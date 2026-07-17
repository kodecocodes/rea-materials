import type { LearningItem } from './types/learning.ts'

export function loadFavoriteIds(fallback: string[]): string[] {
  const stored = localStorage.getItem(
    'learning-tracker-favorites',
  )
  if (stored === null) {
    return fallback
  }
  try {
    const parsed: unknown = JSON.parse(stored)
    if (
      Array.isArray(parsed) &&
      parsed.every((entry) => typeof entry === 'string')
    ) {
      return parsed
    }
  } catch {
    // Stored text wasn't valid JSON — fall back below.
  }
  return fallback
}

export function loadLearningPlan(): LearningItem[] {
  const stored = localStorage.getItem('learning-tracker-plan')
  if (stored === null) {
    return []
  }
  try {
    const parsed: unknown = JSON.parse(stored)
    if (!Array.isArray(parsed)) {
      return []
    }
    const items: LearningItem[] = []
    for (const entry of parsed) {
      if (
        typeof entry === 'object' &&
        entry !== null &&
        'courseId' in entry &&
        'status' in entry &&
        typeof entry.courseId === 'string' &&
        (entry.status === 'Planned' ||
          entry.status === 'In Progress' ||
          entry.status === 'Completed')
      ) {
        items.push({
          courseId: entry.courseId,
          status: entry.status,
        })
      }
    }
    return items
  } catch {
    return []
  }
}

export function loadQuery(): string {
  const stored = localStorage.getItem('learning-tracker-query')
  return stored === null ? '' : stored
}
