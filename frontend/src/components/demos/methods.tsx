import type { ComponentType } from 'react'
import { BrainstormDemo } from './BrainstormDemo'
import { ClusterDemo } from './ClusterDemo'
import { KwlDemo } from './KwlDemo'
import { ProjectDemo } from './ProjectDemo'

/** Metod rasmining nomi (backend/src/content/content.schema.ts dagi METHOD_ARTS) => jonli misoli. */
export const methodDemos: Partial<Record<string, ComponentType>> = {
  brainstorm: BrainstormDemo,
  cluster: ClusterDemo,
  kwl: KwlDemo,
  project: ProjectDemo,
}
