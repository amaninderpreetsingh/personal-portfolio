import { ProjectCategory } from '@/types'

export interface CategoryOption {
  value: ProjectCategory | 'all'
  label: string
}

export const projectCategories: CategoryOption[] = [
  { value: 'all', label: 'All Categories' },
  { value: 'web', label: 'Web Development' },
  { value: 'ml-ai', label: 'ML / AI' },
  { value: 'embedded', label: 'Embedded Systems' },
  { value: 'other', label: 'Other' },
]
