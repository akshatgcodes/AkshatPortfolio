import { achievements } from './achievements'
import { experience } from './experience'
import { projects } from './projects'

// The three proof points shown above the fold. Derived from the other data files so they
// stay true when projects, awards or jobs change.
export const highlights = [
  { value: `${projects.length} projects`, detail: 'live and open source' },
  { value: achievements[0].award, detail: achievements[0].event.replace(' Hack Summit 2026', '') },
  { value: experience[0].role, detail: `Now at ${experience[0].company}` },
]
