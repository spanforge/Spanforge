export const lifecycle = ['draft', 'under-review', 'approved', 'published', 'archived']
export const validDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value

export function statusOf(item) {
  return item.status || 'draft'
}

export function approvalIndex(decisions) {
  const records = new Map()
  const ids = new Set()
  for (const entry of decisions) {
    const key = entry.contentId + '@' + entry.version
    if (![entry.id, entry.contentId, entry.version, entry.reviewer, entry.evidence].every(value => typeof value === 'string' && value.trim())
      || !validDate(entry.approvedAt) || ids.has(entry.id) || records.has(key)) {
      throw Error('Editorial approval ' + key + ': missing fields, invalid date or duplicate approval')
    }
    ids.add(entry.id)
    records.set(key, entry)
  }
  return records
}

export function checkApproval(item, approvals) {
  if (!lifecycle.includes(statusOf(item))) throw Error(item.id + ': invalid lifecycle status')
  if (!['approved', 'published', 'archived'].includes(statusOf(item))) return null
  const record = approvals.get(item.id + '@' + item.version)
  if (!record || record.id !== item.approvalId) throw Error(item.id + ': record an explicit approval for this content ID and version')
  if (!Array.isArray(item.reviewers) || !item.reviewers.includes(record.reviewer)) throw Error(item.id + ': the approver must be an attributed reviewer')
  if (!validDate(item.reviewedAt) || item.reviewedAt > record.approvedAt
    || (item.publishedAt && record.approvedAt > item.publishedAt)) throw Error(item.id + ': expected review ≤ approval ≤ publication')
  return record
}

export function visible(item, preview = false) {
  return statusOf(item) === 'published' || (preview && statusOf(item) !== 'archived')
}

export const editorialPreview = process.env.SPANFORGE_EDITORIAL_PREVIEW === '1'
