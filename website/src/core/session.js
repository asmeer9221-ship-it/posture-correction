export function summarizeReps(reps) {
  const total = reps.length
  const bad = reps.filter(rep => rep.category === 'Bad').length
  const good = total - bad
  return { total, good, bad, goodPercent: total ? good * 100 / total : 0,
    badPercent: total ? bad * 100 / total : 0,
    score: total ? Math.round(reps.reduce((sum, rep) => sum + rep.score, 0) / total) : '—' }
}

// The body tracker governs the overlay; the exercise tracker checks the
// landmarks required for the selected exercise independently.
export function countingBodies(bodies, subjectChanged) {
  return subjectChanged && bodies.length === 1 ? [] : bodies
}
