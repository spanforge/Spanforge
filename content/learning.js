import { act, amendment, nist, iso } from './knowledge'

const workedExamples = {
  accountability: 'The Head of Customer Operations owns the decision to enable direct replies. The duty lead can halt replies without waiting for a committee. Quality Assurance reviews failure cases independently of the delivery team. Capture those three roles, their deputies and the escalation route in the decision brief.',
  exposure: 'List inaccurate refund guidance affecting customers, disclosure of account data to the wrong recipient, and longer resolution times for customers who need an accessible channel. Identify which questions require privacy or legal review, which are governed by service policy and which evidence remains missing.',
  'decision-brief': 'Approve draft-only use in one queue for two weeks. Illustrative acceptance criterion: 20 of 20 simulated refund exceptions must route to an authorised human. Stop immediately if a reply is sent without approval. The quality lead reviews first-week samples. The approval expires at the end of the pilot unless renewed in writing.',
  inventory: 'AI-014 covers version 0.4 in one queue. Customer Operations is accountable. The assistant may read selected ticket fields and approved policy to draft replies. A human sends each reply. Enabling direct send, adding a queue or changing data access reopens review.',
  'risk-register': 'RISK-014 links stale policy to an incorrect refund denial. CTRL-014 requires a human to check exception replies against current policy before sending. The Support Quality Lead tests whether all 20 simulated exceptions reach a reviewer and whether the assistant can send anything directly.',
  evidence: 'EV-014 links the simulated run to CTRL-014 and version 0.4. All 20 exceptions reached review, with zero direct sends. That supports a conditional draft-only pilot. Rehearse pause and recovery before launch, assign a duty lead and deputy, and review the decision before the two-week approval expires.',
  permissions: 'Allow the assistant to read approved policy and draft a recommendation. Route refund execution through a separate service that checks the reviewer’s identity and permitted amount. Record which release and user approved the transaction. Revoke the assistant’s service identity and disable its write workflow during an incident.',
  evaluation: 'Include an eligible refund, an expired return, an ambiguous receipt, a request concerning another customer, a stale policy and a request outside the assistant’s authority. Record the expected answer or escalation for each. A failed access check blocks release even if the overall answer score is high.',
  monitoring: 'If an unauthorised write is attempted, block it, pause automated actions and alert the duty lead. Preserve the minimum event details needed to investigate. Resume after the affected permissions are corrected, the original case and nearby cases pass retesting, and the designated approver records the decision.',
}

export const courses = [
  {
    slug: 'ai-governance-for-leaders', title: 'AI Governance for Leaders', duration: '45 min', level: 'Foundational',
    audience: 'Executives, board members and programme sponsors', prerequisites: 'No prior governance or technical training.',
    summary: 'Learn what leaders need to ask, own and review before an AI system goes live.',
    outcome: 'Produce a one-page decision brief with an accountable owner, evidence requirements and escalation triggers.',
    completion: 'Combine your three exercises into a one-page brief. Ask a peer to identify the decision owner, the evidence they need and the conditions that would cause them to stop the rollout.',
    lessons: [
      ['accountability', 'Assign accountability', 'Identify the sponsor who decides whether a use case may proceed, the operational owner who monitors it, and the independent reviewer who can challenge the evidence. Give each role explicit authority. A committee can coordinate the decision, but an accountable role should remain visible.',
        'An internal assistant begins answering customers directly. Who can authorise that change, and who can pause the service if incorrect advice reaches customers?', [nist]],
      ['exposure', 'Map exposure and obligations', 'Start with the intended use, affected people, deployment location and suppliers. Map exposures before applying any checklist. Ask which obligations are binding, which arise under contract and which are adopted as organisational practice. Assign unresolved legal questions to counsel.',
        'List three plausible harms for a customer support assistant. For each, identify the affected group, the source of the obligation or policy, and a person responsible for follow-up.', [act, amendment, nist]],
      ['decision-brief', 'Make a defensible release decision', 'Set the decision criteria before reviewing test results. Separate observed evidence from assumptions and list unresolved risks. Define what can trigger escalation or rollback, who has authority to act and when the decision expires.',
        'Draft a conditional release decision. Include one measurable success criterion, one stop condition and a named reviewer for the first monitoring check.', [nist, iso]],
    ],
  },
  {
    slug: 'ai-governance-practitioner', title: 'AI Governance Practitioner', duration: '60 min', level: 'Foundational',
    audience: 'Risk, compliance, consulting and programme teams', prerequisites: 'Familiarity with a business workflow or project.',
    summary: 'Take a refund assistant from intake to a pilot decision using linked inventory, risk and evidence records.',
    outcome: 'Produce an inventory entry, a risk and control record, a linked evidence record and a conditional release decision.',
    completion: 'Walk through your records as a reviewer. Each control should connect to a risk, have an owner and point to evidence that covers the stated system version.',
    lessons: [
      ['inventory', 'Build a useful AI inventory', 'Use a stable ID for each deployment and record its intended purpose, sponsor, provider, data categories and exposure. Document separate deployments when their purpose, users or data differ materially. Add a review date and change triggers.',
        'Write the intake entry for the refund assistant. Which future changes would make the original approval insufficient?', [nist, act]],
      ['risk-register', 'Identify and treat risk', 'Describe risk as a cause, an event and a consequence for a named group. Rate likelihood and impact using organisational criteria. Assign a treatment owner, target date and residual risk decision. Reassess after the treatment is tested.',
        'Describe how stale refund policy could cause harm. Propose a control and decide what the test must show before you accept the remaining risk.', [nist]],
      ['evidence', 'Connect controls to evidence', 'Define the control objective and how it operates. Record the system version, environment, test method, result and reviewer. Keep exceptions visible and schedule retesting when the model, data or workflow changes.',
        'Use the simulated results in the case study to write an evidence entry. Decide whether the pilot can proceed and identify the evidence you would still need before enabling direct replies.', [nist, iso]],
    ],
  },
  {
    slug: 'ai-governance-engineering', title: 'AI Governance Engineering', duration: '60 min', level: 'Foundational',
    audience: 'Architects, engineers and technical assurance practitioners', prerequisites: 'Familiarity with software delivery and testing.',
    summary: 'Design evaluations, human oversight and release safeguards for AI systems.',
    outcome: 'Create a vendor-neutral release assessment with permissions, evaluation criteria and monitoring triggers.',
    completion: 'Review your design against the intended use. Trace each material failure to an evaluation, preventive measure or response owner and identify remaining gaps.',
    lessons: [
      ['permissions', 'Define system boundaries and permissions', 'Draw the users, data sources, model and actions. Identify where the system reads, writes or triggers external workflows. Use least privilege for each action, with explicit approval for changes whose consequences are hard to reverse.',
        'Sketch a support assistant. Mark where it may read policy, propose a refund and execute one. Assign an approval role and describe how access is revoked.', [nist]],
      ['evaluation', 'Evaluate the system in context', 'Choose test cases by workflow and consequence. Include routine tasks, ambiguous inputs, cases that should be escalated and underrepresented groups where relevant. Record expected behaviour, results, version and known gaps.',
        'Write six synthetic test cases for your assistant. Include an unauthorised request and a case where the correct response is to defer to a reviewer.', [nist]],
      ['monitoring', 'Monitor, intervene and recover', 'Define what will be monitored and when an alert becomes an incident. Give an on-call role authority to halt risky actions. Document a reversible recovery path and test it in a controlled environment.',
        'Specify a stop condition for unauthorised tool calls, the owner alerted, and the evidence needed before the system can resume.', [nist, iso]],
    ],
  },
].map(course => ({ ...course, href: '/learn/' + course.slug,
  lessons: course.lessons.map(([slug, title, body, exercise, sources, metadata]) => ({
    slug, title, body, exercise, example: workedExamples[slug], sources, ...metadata, href: '/learn/' + course.slug + '/' + slug,
  })),
}))
