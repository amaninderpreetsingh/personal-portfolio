export type TimelineEntryType = 'education' | 'work' | 'project'

export interface TimelineEntry {
  id: string
  year: string
  title: string
  subtitle?: string
  description: string
  type: TimelineEntryType
  skills?: string[]
}
