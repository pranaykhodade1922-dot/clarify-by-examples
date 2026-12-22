// Preserve the first row for each exact email, in file order.
export function contactIds(rows) {
  const seen = new Set()
  const ids = []
  for (const {email,id} of rows) {
    if (seen.has(email)) continue
    seen.add(email)
    ids.push(id)
  }
  return ids
}
