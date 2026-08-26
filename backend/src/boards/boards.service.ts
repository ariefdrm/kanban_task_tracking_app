import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ColumnType } from '../generated/prisma/enums';
import { CreateBoardDto } from './dto/create-board.dto';
import { UpdateBoardDto } from './dto/update-board.dto';
import { DEFAULT_TASK_PAGE_SIZE } from '../task/task.constants';

const DEFAULT_COLUMNS: { name: string; type: ColumnType; position: number }[] =
  [
    { name: 'Todo', type: 'TODO', position: 0 },
    { name: 'Doing', type: 'IN_PROGRESS', position: 1 },
    { name: 'Done', type: 'DONE', position: 2 },
  ];

@Injectable()
export class BoardsService {
  constructor(private readonly prisma: PrismaService) {}

  create(userId: string, dto: CreateBoardDto) {
    return this.prisma.board.create({
      data: {
        name: dto.name,
        userId,
        columns: { create: DEFAULT_COLUMNS },
      },
      include: { columns: { orderBy: { position: 'asc' } } },
    });
  }

  async findAllForUser(userId: string) {
    // Include a per-board task total so the boards list can show an accurate
    // count. Tasks aren't a direct Board relation (Board → Column → Task), so
    // count them per column via _count and sum, without shipping every task.
    const boards = await this.prisma.board.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: {
        columns: { select: { _count: { select: { tasks: true } } } },
      },
    });
    return boards.map(({ columns, ...board }) => ({
      ...board,
      taskCount: columns.reduce((sum, c) => sum + c._count.tasks, 0),
    }));
  }

  async findOneForUser(userId: string, boardId: string) {
    // Embed only the FIRST page of tasks per column plus a total count, so a
    // board with many tasks stays cheap to load. The frontend seeds its
    // infinite scroll from these and fetches further pages via GET /tasks.
    const board = await this.prisma.board.findUnique({
      where: { id: boardId },
      include: {
        columns: {
          orderBy: { position: 'asc' },
          include: {
            tasks: { orderBy: { position: 'asc' }, take: DEFAULT_TASK_PAGE_SIZE },
            _count: { select: { tasks: true } },
          },
        },
      },
    });
    if (!board) throw new NotFoundException('Board not found');
    if (board.userId !== userId) throw new ForbiddenException('Forbidden');
    return board;
  }

  async update(userId: string, boardId: string, dto: UpdateBoardDto) {
    await this.assertOwnership(userId, boardId);
    return this.prisma.board.update({
      where: { id: boardId },
      data: { name: dto.name },
    });
  }

  async remove(userId: string, boardId: string) {
    await this.assertOwnership(userId, boardId);
    await this.prisma.board.delete({ where: { id: boardId } });
    return { id: boardId, deleted: true };
  }

  private async assertOwnership(userId: string, boardId: string) {
    const board = await this.prisma.board.findUnique({
      where: { id: boardId },
      select: { userId: true },
    });
    if (!board) throw new NotFoundException('Board not found');
    if (board.userId !== userId) throw new ForbiddenException('Forbidden');
  }
}
