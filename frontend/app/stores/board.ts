import { defineStore } from 'pinia'
import type {
  Board,
  Column,
  ColumnType,
  Task,
  TaskPage,
  TaskPriority,
} from '~/types/api'

// Tasks per page for infinite scroll — matches the backend default so the
// first page embedded in the board detail lines up with subsequent fetches.
const TASK_PAGE_SIZE = 10

// Per-column pagination bookkeeping for infinite scroll.
interface ColumnPaging {
  // Keyset cursor = the last task position fetched via pagination. null before
  // any page has advanced it.
  cursor: number | null
  hasMore: boolean
  loading: boolean
  total: number
}

interface BoardState {
  board: Board | null
  loading: boolean
  error: string | null
  // Keyed by column id.
  taskPaging: Record<string, ColumnPaging>
}

interface CreateTaskInput {
  title: string
  description?: string
  priority?: TaskPriority
  dueDate?: string | null
}

interface UpdateTaskInput {
  title?: string
  description?: string | null
  priority?: TaskPriority
  dueDate?: string | null
}

export const useBoardStore = defineStore('board', {
  state: (): BoardState => ({
    board: null,
    loading: false,
    error: null,
    taskPaging: {},
  }),

  getters: {
    columns: (s): Column[] => s.board?.columns ?? [],
    // Real total across all columns (loaded + not-yet-loaded), from the paging
    // totals. Falls back to the loaded count before paging is seeded.
    totalTasks: (s): number =>
      (s.board?.columns ?? []).reduce(
        (acc, c) => acc + (s.taskPaging[c.id]?.total ?? c.tasks?.length ?? 0),
        0,
      ),
    findColumn:
      (s) =>
      (id: string): Column | null =>
        s.board?.columns?.find((c) => c.id === id) ?? null,
    // Total task count for a column (loaded + remaining).
    columnTotal:
      (s) =>
      (id: string): number =>
        s.taskPaging[id]?.total ??
        s.board?.columns?.find((c) => c.id === id)?.tasks?.length ??
        0,
    columnHasMore:
      (s) =>
      (id: string): boolean =>
        s.taskPaging[id]?.hasMore ?? false,
    columnLoadingMore:
      (s) =>
      (id: string): boolean =>
        s.taskPaging[id]?.loading ?? false,
  },

  actions: {
    async fetch(id: string) {
      const api = useApi()
      this.loading = true
      this.error = null
      try {
        const board = await api.get<Board>(`/boards/${id}`)
        this.board = board
        this.seedPaging(board)
        return board
      } catch (err: unknown) {
        this.error = errorMessage(err, 'Could not load board')
        throw err
      } finally {
        this.loading = false
      }
    },

    // Initialise infinite-scroll bookkeeping from the first page embedded in
    // the board detail. `column.tasks` holds the first page; `_count.tasks` is
    // the true total.
    seedPaging(board: Board) {
      const paging: Record<string, ColumnPaging> = {}
      for (const col of board.columns ?? []) {
        const loaded = col.tasks ?? []
        const total = col._count?.tasks ?? loaded.length
        paging[col.id] = {
          cursor: loaded.length ? loaded[loaded.length - 1]!.position : null,
          hasMore: loaded.length < total,
          loading: false,
          total,
        }
      }
      this.taskPaging = paging
    },

    // Fetch and append the next page of tasks for a column (infinite scroll).
    async loadMoreTasks(columnId: string) {
      const paging = this.taskPaging[columnId]
      const col = this.board?.columns?.find((c) => c.id === columnId)
      if (!paging || !col || paging.loading || !paging.hasMore) return

      paging.loading = true
      try {
        const api = useApi()
        const params = new URLSearchParams({
          columnId,
          limit: String(TASK_PAGE_SIZE),
        })
        if (paging.cursor !== null) params.set('cursor', String(paging.cursor))

        const page = await api.get<TaskPage>(`/tasks?${params.toString()}`)

        // Merge by id (a just-created task may already sit in the list) and
        // keep the array ordered by position so gaps close correctly.
        const seen = new Set((col.tasks ?? []).map((t) => t.id))
        const merged = [...(col.tasks ?? [])]
        for (const t of page.items) if (!seen.has(t.id)) merged.push(t)
        merged.sort((a, b) => a.position - b.position)
        col.tasks = merged

        if (page.nextCursor !== null) paging.cursor = page.nextCursor
        paging.hasMore = page.hasMore
      } finally {
        paging.loading = false
      }
    },

    clear() {
      this.board = null
      this.error = null
      this.loading = false
      this.taskPaging = {}
    },

    async renameBoard(name: string) {
      if (!this.board) return
      const api = useApi()
      const updated = await api.patch<Board>(`/boards/${this.board.id}`, { name })
      this.board.name = updated.name
      this.board.updatedAt = updated.updatedAt
      return updated
    },

    async createTask(columnId: string, payload: CreateTaskInput): Promise<Task> {
      const api = useApi()
      const body: Record<string, unknown> = { columnId, title: payload.title }
      if (payload.description) body.description = payload.description
      if (payload.priority) body.priority = payload.priority
      if (payload.dueDate) body.dueDate = payload.dueDate
      const task = await api.post<Task>('/tasks', body)
      const col = this.board?.columns?.find((c) => c.id === columnId)
      if (col) {
        if (!col.tasks) col.tasks = []
        col.tasks.push(task)
      }
      // New task is appended at the end (highest position). Bump the total so
      // the count badge and hasMore stay correct; the paging cursor is left
      // untouched so any not-yet-loaded middle pages still fill in on scroll.
      const paging = this.taskPaging[columnId]
      if (paging) paging.total += 1
      return task
    },

    async updateTask(taskId: string, patch: UpdateTaskInput): Promise<Task> {
      const api = useApi()
      const updated = await api.patch<Task>(`/tasks/${taskId}`, patch)
      for (const col of this.board?.columns ?? []) {
        const idx = (col.tasks ?? []).findIndex((t) => t.id === taskId)
        if (idx >= 0 && col.tasks) {
          col.tasks[idx] = updated
          break
        }
      }
      return updated
    },

    async deleteTask(taskId: string) {
      const api = useApi()
      await api.delete(`/tasks/${taskId}`)
      for (const col of this.board?.columns ?? []) {
        const idx = (col.tasks ?? []).findIndex((t) => t.id === taskId)
        if (idx >= 0 && col.tasks) {
          col.tasks.splice(idx, 1)
          const paging = this.taskPaging[col.id]
          if (paging) paging.total = Math.max(0, paging.total - 1)
          break
        }
      }
    },

    /**
     * Called after a drag completes. The store assumes the optimistic UI
     * update (array splice) already happened via vue-draggable-plus v-model.
     * On failure we refetch to resync.
     */
    async persistTaskMove(
      taskId: string,
      targetColumnId: string,
      sourceColumnId: string,
      newIndex: number,
    ) {
      const api = useApi()
      try {
        if (targetColumnId === sourceColumnId) {
          await api.post(`/tasks/${taskId}/reorder`, { position: newIndex })
        } else {
          await api.post(`/tasks/${taskId}/move`, {
            targetColumnId,
            position: newIndex,
          })
          // The task moved between columns (its DOM node was already spliced
          // across by the drag). Keep the per-column totals in sync.
          const from = this.taskPaging[sourceColumnId]
          const to = this.taskPaging[targetColumnId]
          if (from) from.total = Math.max(0, from.total - 1)
          if (to) to.total += 1
        }
      } catch (err) {
        if (this.board) await this.fetch(this.board.id).catch(() => {})
        throw err
      }
    },

    async persistColumnReorder(columnId: string, newIndex: number) {
      const api = useApi()
      try {
        await api.post(`/columns/${columnId}/reorder`, { position: newIndex })
      } catch (err) {
        if (this.board) await this.fetch(this.board.id).catch(() => {})
        throw err
      }
    },

    async createColumn(name: string, type: ColumnType = 'TODO'): Promise<Column> {
      if (!this.board) throw new Error('No active board')
      const api = useApi()
      const created = await api.post<Column>('/columns', {
        boardId: this.board.id,
        name,
        type,
      })
      if (!this.board.columns) this.board.columns = []
      this.board.columns.push({ ...created, tasks: [] })
      this.taskPaging[created.id] = {
        cursor: null,
        hasMore: false,
        loading: false,
        total: 0,
      }
      return created
    },

    async updateColumn(
      columnId: string,
      patch: { name?: string; type?: ColumnType },
    ): Promise<Column> {
      const api = useApi()
      const updated = await api.patch<Column>(`/columns/${columnId}`, patch)
      const col = this.board?.columns?.find((c) => c.id === columnId)
      if (col) {
        col.name = updated.name
        col.type = updated.type
      }
      return updated
    },

    async deleteColumn(columnId: string) {
      const api = useApi()
      await api.delete(`/columns/${columnId}`)
      if (this.board) {
        this.board.columns = (this.board.columns ?? []).filter(
          (c) => c.id !== columnId,
        )
      }
    },
  },
})

function errorMessage(err: unknown, fallback: string): string {
  const m =
    (err as { data?: { message?: string | string[] }; message?: string })?.data
      ?.message ?? (err as { message?: string })?.message
  if (!m) return fallback
  return Array.isArray(m) ? m.join(', ') : m
}
