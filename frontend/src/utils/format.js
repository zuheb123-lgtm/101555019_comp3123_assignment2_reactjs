// helpers to show numbers and dates nicely

const money = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' })

export function formatSalary(value) {
  const num = Number(value)
  return Number.isFinite(num) ? money.format(num) : '-'
}

// dates come back like 2024-03-15T00:00:00.000Z. use UTC so it doesnt show the day before
export function formatDate(value) {
  if (!value) return '-'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return '-'
  return d.toLocaleDateString('en-CA', { timeZone: 'UTC', year: 'numeric', month: 'short', day: 'numeric' })
}

export function fullName(emp) {
  return `${emp?.first_name || ''} ${emp?.last_name || ''}`.trim()
}
