// Single source for course -> category. Every page reads this.
// Courses change each year: list only what ran last season (from that season's flier).
// No per-category colors: yellow is reserved for the highlighter and the primary button.
export const season = 'Summer 2026'

export const categories = [
  { name: 'Code', courses: ['Intro to Python Programming', 'Intro to Java / AP CSA'] },
  { name: 'AI', courses: ['Intro to AI / Machine Learning'] },
  { name: 'Math', courses: ['Intro to Algebra'] },
] as const satisfies readonly { name: string; courses: readonly string[] }[]

export type Course = (typeof categories)[number]['courses'][number]
