<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { VueDraggable } from 'vue-draggable-plus'
import { MoreHorizontal, Plus, Pencil, Trash2, Loader2 } from 'lucide-vue-next'
import type { Column, ColumnType, Task } from '~/types/api'

const props = defineProps<{ column: Column }>()
const emit = defineEmits<{
  openTask: [task: Task]
  addTask: [column: Column]
  editColumn: [column: Column]
  deleteColumn: [column: Column]
}>()

const board = useBoardStore()

const typeMeta: Record<ColumnType, { label: string; dot: string; accent: string }> = {
  TODO: {
    label: 'Backlog',
    dot: 'bg-ink-muted/60 dark:bg-ink-muted-dark/60',
    accent: 'before:bg-ink-muted/40',
  },
  IN_PROGRESS: {
    label: 'In motion',
    dot: 'bg-warning',
    accent: 'before:bg-warning',
  },
  DONE: {
    label: 'Complete',
    dot: 'bg-success',
    accent: 'before:bg-success',
  },
}

const meta = computed(() => typeMeta[props.column.type])
// Real total (loaded + not-yet-loaded), so the badge is honest even with
// pages still unfetched.
const total = computed(() => board.columnTotal(props.column.id))
const hasMore = computed(() => board.columnHasMore(props.column.id))
const loadingMore = computed(() => board.columnLoadingMore(props.column.id))

const tasksList = computed({
  get: () => props.column.tasks ?? [],
  set: (val: Task[]) => {
    props.column.tasks = val
  },
})

interface SortableEvent {
  oldIndex?: number
  newIndex?: number
  from?: HTMLElement
  to?: HTMLElement
  item?: HTMLElement
}

function onUpdate(e: SortableEvent) {
  if (e.newIndex == null) return
  const task = tasksList.value[e.newIndex]
  if (!task) return
  board
    .persistTaskMove(task.id, props.column.id, props.column.id, e.newIndex)
    .catch(() => {})
}

function onAdd(e: SortableEvent) {
  if (e.newIndex == null) return
  const task = tasksList.value[e.newIndex]
  if (!task) return
  const sourceColumnId = e.from?.dataset?.columnId
  if (!sourceColumnId) return
  board
    .persistTaskMove(task.id, props.column.id, sourceColumnId, e.newIndex)
    .catch(() => {})
}

// ── Infinite scroll ─────────────────────────────────────────────────────────
// The task list scrolls inside `scrollEl`. A sentinel sits at the bottom; when
// it enters view we keep loading pages until it's pushed out or nothing remains
// — this also fills short columns on first render without a manual scroll.
const scrollEl = ref<HTMLElement | null>(null)
const sentinelEl = ref<HTMLElement | null>(null)
let observer: IntersectionObserver | null = null
let filling = false

const PREFETCH_PX = 200

function sentinelWithinReach(): boolean {
  const s = sentinelEl.value
  const r = scrollEl.value
  if (!s || !r) return false
  return s.getBoundingClientRect().top <= r.getBoundingClientRect().bottom + PREFETCH_PX
}

async function fill() {
  if (filling) return
  filling = true
  try {
    while (
      board.columnHasMore(props.column.id) &&
      !board.columnLoadingMore(props.column.id) &&
      sentinelWithinReach()
    ) {
      await board.loadMoreTasks(props.column.id)
      await nextTick()
    }
  } finally {
    filling = false
  }
}

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) void fill()
    },
    { root: scrollEl.value, rootMargin: `${PREFETCH_PX}px` },
  )
  if (sentinelEl.value) observer.observe(sentinelEl.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  observer = null
})
</script>

<template>
  <section
    :class="[
      'relative flex w-72 shrink-0 flex-col rounded-card border border-border bg-surface dark:bg-surface-dark dark:border-border-dark overflow-hidden',
      'before:absolute before:top-0 before:left-0 before:right-0 before:h-px',
      meta.accent,
    ]"
  >
    <header class="flex items-center gap-2 px-3.5 pt-3.5 pb-2.5">
      <div class="column-drag-handle flex items-center gap-2 min-w-0 flex-1 cursor-grab active:cursor-grabbing select-none">
        <span :class="['inline-block h-1.5 w-1.5 rounded-full', meta.dot]" />
        <div class="min-w-0 flex-1">
          <p class="eyebrow truncate">{{ meta.label }}</p>
          <h3 class="font-sans text-sm font-semibold leading-tight tracking-tight text-ink dark:text-ink-dark truncate">
            {{ column.name }}
          </h3>
        </div>
      </div>
      <span class="text-[11px] tabular text-ink-muted">{{ total }}</span>
      <AppDropdown align="right" width="w-40">
        <template #trigger="{ toggle, open }">
          <button
            type="button"
            class="p-1 rounded-button text-ink-muted hover:text-ink hover:bg-canvas dark:hover:bg-canvas-dark dark:hover:text-ink-dark transition-colors"
            :class="{ 'text-ink dark:text-ink-dark': open }"
            aria-label="Column actions"
            @click="toggle"
          >
            <MoreHorizontal class="h-4 w-4" />
          </button>
        </template>
        <template #default>
          <ul class="py-1 text-sm">
            <li>
              <button
                type="button"
                class="flex w-full items-center gap-2 px-3 py-2 text-left text-ink hover:bg-canvas dark:text-ink-dark dark:hover:bg-canvas-dark"
                @click="emit('editColumn', column)"
              >
                <Pencil class="h-3.5 w-3.5" />
                Edit column
              </button>
            </li>
            <li>
              <button
                type="button"
                class="flex w-full items-center gap-2 px-3 py-2 text-left text-danger hover:bg-canvas dark:hover:bg-canvas-dark"
                @click="emit('deleteColumn', column)"
              >
                <Trash2 class="h-3.5 w-3.5" />
                Delete column
              </button>
            </li>
          </ul>
        </template>
      </AppDropdown>
    </header>

    <!-- Add task — pinned above the scrolling list so it stays reachable no
         matter how many tasks the column holds. -->
    <div class="px-2.5 pb-1.5">
      <button
        type="button"
        class="group/add flex w-full items-center justify-center gap-2 rounded-card border border-dashed border-border dark:border-border-dark px-2 py-2 text-xs text-ink-muted hover:border-ink/40 hover:bg-canvas hover:text-ink dark:hover:border-ink-dark/40 dark:hover:bg-canvas-dark dark:hover:text-ink-dark transition-colors"
        @click="emit('addTask', column)"
      >
        <Plus class="h-3.5 w-3.5 transition-transform group-hover/add:rotate-90 duration-300 ease-out-expo" />
        <span>Add task</span>
      </button>
    </div>

    <div
      ref="scrollEl"
      class="min-h-0 max-h-[calc(100vh-17rem)] overflow-y-auto scrollbar-thin px-2.5 pb-2.5"
    >
      <VueDraggable
        v-model="tasksList"
        :animation="180"
        :group="{ name: 'tasks', pull: true, put: true }"
        ghost-class="kanban-ghost"
        drag-class="kanban-drag"
        :data-column-id="column.id"
        class="flex flex-col gap-2 min-h-[3rem]"
        @update="onUpdate"
        @add="onAdd"
      >
        <TaskCard
          v-for="task in tasksList"
          :key="task.id"
          :task="task"
          @open="emit('openTask', $event)"
        />
      </VueDraggable>

      <p
        v-if="!tasksList.length && !hasMore && !loadingMore"
        class="mt-1 rounded-card border border-dashed border-border dark:border-border-dark px-3 py-6 text-center text-[11px] text-ink-muted"
      >
        Drop a task here, or add one above.
      </p>

      <!-- Infinite-scroll sentinel + loading state -->
      <div ref="sentinelEl" aria-hidden="true" class="h-px w-full" />
      <div
        v-if="loadingMore"
        class="flex items-center justify-center gap-2 py-3 text-[11px] text-ink-muted"
      >
        <Loader2 class="h-3.5 w-3.5 animate-spin" />
        Loading more…
      </div>
    </div>
  </section>
</template>

<style scoped>
.kanban-ghost {
  opacity: 0.4;
  background: theme('colors.accent.soft');
}
.dark .kanban-ghost {
  background: theme('colors.accent.softDark');
}
.kanban-drag {
  cursor: grabbing;
}
</style>
