import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsUUID, Max, Min } from 'class-validator';
import { MAX_TASK_PAGE_SIZE } from '../task.constants';

export class ListTasksDto {
  @ApiProperty({ format: 'uuid', description: 'Column to list tasks from' })
  @IsUUID()
  columnId: string;

  @ApiPropertyOptional({
    minimum: 0,
    description:
      'Keyset cursor — return tasks whose position is greater than this. ' +
      'Pass the `nextCursor` from the previous page; omit for the first page.',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  cursor?: number;

  @ApiPropertyOptional({
    minimum: 1,
    maximum: MAX_TASK_PAGE_SIZE,
    description: 'Max tasks to return (default 10).',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(MAX_TASK_PAGE_SIZE)
  limit?: number;
}
