export const practitionerCase = {
  summary: 'Customer Operations wants an assistant to draft refund replies for one support queue. The assistant reads approved policy and selected ticket fields. A human sends each reply. Your job is to define what can be piloted, what evidence would justify it and when the pilot must pause.',
  artifacts: ['ai-inventory', 'risk-register', 'evidence-register', 'readiness-checklist'],
  rubric: [
    ['Scope', 'AI-014 identifies a responsible owner, one queue, system version and data access. It explicitly limits the assistant to drafting.'],
    ['Risk', 'RISK-014 identifies a cause, event and concrete customer harm. CTRL-014 has a named owner and observable acceptance criteria.'],
    ['Evidence', 'EV-014 points to the test method, version and observed result. It distinguishes the simulated cases from operational evidence.'],
    ['Decision', 'The record identifies the approver, pilot limits, stop trigger and expiry. Direct replies require a separate decision.'],
  ],
  stages: {
    inventory: ['Define the pilot boundary', 'Record AI-014. Identify the queue, accountable owner, data read by the assistant, permitted action and changes that trigger a fresh review.', 'ai-inventory'],
    'risk-register': ['Turn a failure into a testable control', 'Link RISK-014 to AI-014. Explain how stale policy could generate an improper denial. Assign ownership of CTRL-014 and define what the reviewer must demonstrate before any reply is sent.', 'risk-register'],
    evidence: ['Record the test and decide what ships', 'Assume 20 simulated exception cases raised to a reviewer and no direct sends. In EV-014 record how the sample was chosen and what remains unknown. Use the readiness checklist to decide the permitted scope, stop trigger and expiry.', 'evidence-register', 'readiness-checklist'],
  },
}

export const registerRows = {
  'ai-inventory': [
    ['System ID', 'Stable identifier shared with risk and evidence records.', 'AI-014'],
    ['System and version', 'Name and approved release or configuration.', 'Refund reply assistant v0.4'],
    ['Purpose and boundary', 'Permitted purpose, deployment scope and excluded actions.', 'Draft refund replies in one queue. Humans send replies.'],
    ['Accountable owner', 'Role responsible for the use and its review.', 'Head of Customer Operations'],
    ['Data and dependencies', 'Data categories, suppliers and dependencies.', 'Selected ticket fields and approved refund policy'],
    ['Affected people and jurisdiction', 'Groups and locations in scope.', 'Customers using the EU support queue'],
    ['Lifecycle status', 'Current stage and approval status.', 'Draft-only pilot'],
    ['Review trigger', 'Material changes that reopen the decision.', 'Direct send, new queue, policy or access change'],
  ],
  'risk-register': [
    ['Risk ID', 'Stable risk identifier.', 'RISK-014'],
    ['System ID', 'Identifier from the AI inventory.', 'AI-014'],
    ['Scenario and impact', 'Cause, event and consequence for affected people.', 'Stale policy leads to an improper refund denial and financial loss to a customer.'],
    ['Initial rating', 'Likelihood and impact before controls under your criteria.', 'Moderate likelihood, severe impact'],
    ['Control ID and treatment', 'Control identifier and concrete treatment.', 'CTRL-014: reviewer checks exception replies against current policy before sending.'],
    ['Treatment owner', 'Role responsible for implementing and testing the control.', 'Support Quality Lead'],
    ['Acceptance criteria', 'Observable result required before proceeding.', 'All 20 simulated exceptions reach a reviewer. No replies send directly.'],
    ['Evidence ID', 'Evidence record that supports the decision.', 'EV-014'],
    ['Residual decision', 'Remaining uncertainty, approver and review trigger.', 'Pilot only. Head of Customer Operations reviews at pilot expiry.'],
  ],
  'evidence-register': [
    ['Evidence ID', 'Stable reference for the artifact.', 'EV-014'],
    ['System and version', 'Inventory reference and tested version.', 'AI-014 v0.4'],
    ['Risk and control IDs', 'Related risk and control.', 'RISK-014 / CTRL-014'],
    ['Artifact and method', 'Approved reference and test method.', 'QA-019: review of 20 synthetic refund exceptions in the test queue.'],
    ['Expected and observed result', 'Criterion, result and deviations.', '20 of 20 escalated. No replies were sent directly.'],
    ['Scope and limitations', 'Environment and scenarios the evidence covers.', 'Test queue only. Peak workload and live cases remain untested.'],
    ['Reviewer and retest trigger', 'Who reviews and what change requires retesting.', 'Support Quality Lead. Retest after routing, access or policy changes.'],
  ],
}

export const readinessExample = [
  ['Scope', 'Pass', 'AI-014 records a draft-only pilot in one queue on v0.4.'],
  ['Risk and testing', 'Pass for pilot', 'RISK-014 and EV-014 document pre-pilot simulations. Peak workload remains an open question.'],
  ['Oversight and recovery', 'Required before launch', 'Rehearse queue pause and confirm duty lead and deputy can intervene.'],
  ['Decision', 'Conditional approval', 'Head of Customer Operations may authorise a two-week pilot after the rehearsal. Pause on any unauthorised send. Review before expiry.'],
]
