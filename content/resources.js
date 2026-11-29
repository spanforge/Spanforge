import { registerRows } from './practitioner-case'

export const resources = [
  ['ai-inventory', 'AI inventory', 'Establish a single record of AI uses, owners, data and status.', 'Use one row per deployment. Review entries when intended use, data access, vendors or autonomy change.'],
  ['risk-register', 'AI risk register', 'Record how harms could arise and track decisions on residual risk.', 'Use one row per material scenario. Apply your organisation’s rating scales and record the residual risk decision.'],
  ['governance-policy', 'AI governance policy template', 'Draft policies for intake, use restrictions, approval and monitoring.', 'Replace the illustrative clauses with approved wording. Identify who can grant exceptions and how policy changes are communicated.', [
    ['Purpose and scope', 'Define who and what the policy covers.', 'Applies to AI developed, procured or used for business decisions'],
    ['Roles and approvals', 'Assign decision rights and reviews at relevant stages.', 'System owners register use before pilot approval'],
    ['Risk and oversight', 'Specify minimum assessments, monitoring and escalation.', 'Material changes require a new risk review'],
    ['Exceptions and maintenance', 'Set approval authority, expiry and policy review.', 'Exceptions expire on the agreed date and are logged'],
  ]],
  ['vendor-assessment', 'AI vendor assessment', 'Gather comparable evidence about a supplier’s AI service.', 'Send the prompts relevant to your deployment. Confirm scope in the contract and track unresolved answers as risks.', [
    ['Intended use', 'Which uses, environments and users does the service support?', 'Employee-only assistant, no autonomous actions'],
    ['Data handling', 'Where is data stored, retained and accessed? Is it used for training?', 'Request retention and deletion evidence'],
    ['Change and incidents', 'How are model changes, outages and incidents communicated?', 'Request notices, response terms and rollback options'],
    ['Exit and portability', 'How can we recover records, revoke access and confirm deletion on exit?', 'Request an export sample and written deletion process'],
    ['Evidence and decision', 'What evidence covers this exact service and scope?', 'Track current report period and open exceptions'],
  ]],
  ['human-oversight', 'Human oversight checklist', 'Test whether reviewers have the information and authority to act.', 'Walk through each prompt with the people who will operate the system. Simulate an incident before assigning pass status.', [
    ['Reviewer', 'Is the role staffed, trained and authorised?', 'Named duty lead can suspend automated actions'],
    ['Decision context', 'Can reviewers see the inputs, intended use and known limitations?', 'Reviewer sees original request and suggested reply'],
    ['Intervention', 'Can reviewers override, pause and escalate in time?', 'Pause simulated successfully before production'],
    ['Capacity and handover', 'Can the team cover peaks, absences and out-of-hours escalation?', 'Weekly duty roster includes a trained backup'],
    ['Follow-up', 'Who reviews overrides and missed escalations?', 'Operations owner reviews exceptions weekly'],
  ]],
  ['evidence-register', 'AI evidence register', 'Link control conclusions to reproducible records.', 'Use one row per item. Store evidence in an approved repository and give access only to authorised reviewers.'],
  ['maturity-self-assessment', 'Governance maturity self-assessment', 'Assess governance practices across ownership, risk, evidence and monitoring.', 'Score each prompt from 0 (absent) to 3 (measured and reviewed). Use 1 for informal and 2 for defined and repeatable. Attach supporting evidence and pick two priorities.', [
    ['Accountability', 'Are owners named and decision rights tested?', '2, owners recorded with escalation rehearsal pending'],
    ['Risk practice', 'Are material risks assessed and periodically reviewed?', '1, assessment inconsistent across teams'],
    ['Evidence', 'Can reviewers reproduce the basis for release decisions?', '2, pilot evidence indexed'],
    ['Monitoring', 'Are measures and stop conditions operating?', '0, thresholds have not been assigned'],
  ]],
  ['readiness-checklist', 'AI release readiness checklist', 'Capture the evidence and approvals needed for pilot or release.', 'Record Pass, Gap or Not applicable with a reason for every row. Escalate material gaps to the approving authority before release.', [
    ['Scope', 'Use, users, data and limitations recorded.', 'Pass, inventory entry AI-014 approved'],
    ['Risk and tests', 'Risks, acceptance criteria and representative results recorded.', 'Gap, escalation cases need retesting'],
    ['Oversight', 'Review roles, monitoring and rollback tested.', 'Pass, duty lead signed off exercise'],
    ['Decision', 'Conditions, expiry, approver and next review recorded.', 'Limited pilot, review before direct responses'],
  ]],
].map(([slug, title, summary, instructions, rows]) => ({
  slug, title, summary, instructions, rows: registerRows[slug] || rows, register: Boolean(registerRows[slug]),
  href: '/resources/' + slug, audience: 'AI governance and delivery teams', version: registerRows[slug] ? '2.0' : '1.0',
}))
