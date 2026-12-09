function inDays(n) {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return d.toISOString().slice(0, 10)
}

export const sampleItems = [
  { id: 1, name: 'Milk', barcode: '', quantity: 1, expiration: inDays(2) },
  { id: 2, name: 'Spinach', barcode: '', quantity: 1, expiration: inDays(-1) },
  { id: 3, name: 'Greek Yogurt', barcode: '', quantity: 4, expiration: inDays(6) },
  { id: 4, name: 'Cheddar', barcode: '', quantity: 1, expiration: inDays(21) },
]

export function daysLeft(date) {
  const today = new Date().toISOString().slice(0, 10)
  return Math.round((new Date(date) - new Date(today)) / 86400000)
}

export function status(days) {
  if (days < 0) return 'expired'
  if (days <= 3) return 'soon'
  return 'fresh'
}
