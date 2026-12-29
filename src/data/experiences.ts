export const experienceMeta = {
  necomplus: { startYear: 2023, endYear: null },
  posiziona: { startYear: 2019, endYear: 2023 },
  coffizine: { startYear: 2023, endYear: 2023 },
} as const

export type ExperienceId = keyof typeof experienceMeta

function sortByRecency(a: ExperienceId, b: ExperienceId) {
  const endA = experienceMeta[a].endYear ?? Number.POSITIVE_INFINITY
  const endB = experienceMeta[b].endYear ?? Number.POSITIVE_INFINITY

  if (endB !== endA) return endB - endA

  return experienceMeta[b].startYear - experienceMeta[a].startYear
}

export const experienceOrder = (
  Object.keys(experienceMeta) as ExperienceId[]
).sort(sortByRecency)
