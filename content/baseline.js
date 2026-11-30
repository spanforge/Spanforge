const baseline = {
  '/knowledge/regulations': ['eu-ai-act', 'gdpr', 'hipaa', 'india-dpdp'],
  '/knowledge/standards': ['iso-23894', 'iso-42001', 'nist-ai-rmf', 'soc-2'],
  '/knowledge/topics': ['readiness-gates', 'trust-method'],
  '/learn': ['ai-governance-engineering', 'ai-governance-for-leaders', 'ai-governance-practitioner'],
  '/learn/ai-governance-engineering': ['evaluation', 'monitoring', 'permissions'],
  '/learn/ai-governance-for-leaders': ['accountability', 'decision-brief', 'exposure'],
  '/learn/ai-governance-practitioner': ['evidence', 'inventory', 'risk-register'],
  '/research': ['eu-ai-act-high-risk-timeline', 'governance-evidence-across-frameworks', 'six-questions-before-ai-kickoff'],
  '/resources': ['ai-inventory', 'evidence-register', 'governance-policy', 'human-oversight', 'maturity-self-assessment', 'readiness-checklist', 'risk-register', 'vendor-assessment'],
}

const routes = new Set(Object.entries(baseline).flatMap(([prefix, slugs]) => slugs.map(slug => prefix + '/' + slug)))
export const isBaseline = route => routes.has(route)
