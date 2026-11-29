export const reviewed = '2026-11-29'
export const nist = ['NIST AI RMF 1.0', 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf']
export const iso = ['ISO/IEC 42001:2023', 'https://www.iso.org/standard/42001']
export const act = ['EU AI Act, consolidated text', 'https://eur-lex.europa.eu/eli/reg/2024/1689']
export const amendment = ['Regulation (EU) 2026/1744', 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng']
const dpdp = ['Digital Personal Data Protection Act, 2023', 'https://www.indiacode.nic.in/indiacode/handle/123456789/22037?view_type=browse']
const rules = ['MeitY Digital Personal Data Protection Rules, 2025', 'https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa?pageTitle=Digital-Personal-Data-Protection-Rules-2025']
export const topics = ['AI governance', 'AI risk management', 'AI regulation', 'International standards', 'Data governance', 'Responsible AI', 'AI security', 'Agentic AI governance', 'AI assurance', 'Enterprise governance', 'Sector governance', 'Third-party AI risk']
export const categories = [
  ['regulations', 'Regulations', 'Scope, applicability and timing for binding requirements.'],
  ['standards', 'Standards & frameworks', 'Management systems, risk guidance and assurance frameworks.'],
  ['topics', 'Topics & sectors', 'Practical questions for governance teams.'],
  ['glossary', 'Glossary', 'Plain-language definitions for common governance terms.'],
]
export const guides = [
  ['eu-ai-act', 'EU AI Act', 'regulations', 'European Union', 'Binding law', ['AI regulation', 'AI governance'],
    'Identify operator roles, risk classification and applicable dates under the amended AI Act.',
    [
      ['Scope & applicability', 'Start with Article 2. Identify the system, intended purpose, operator role and EU connection. Some providers and deployers outside the EU can be in scope when the output is used in the Union. Review exclusions and transition provisions separately.'],
      ['Requirements & dates', 'The Act entered into force on 1 August 2024. The general application date remains 2 August 2026. The enacted 2026 amendment moves Chapter III Sections 1–3, except Article 6(5), to 2 December 2027 for Article 6(2)/Annex III systems and 2 August 2028 for Article 6(1)/Annex I systems. Consult Articles 111 and 113 for earlier phases and special transitions.'],
      ['Enforcement', 'Article 99 provides different ceilings by infringement. Violations of Article 5 can attract up to €35 million or 7% of worldwide annual turnover. Read the full provision for the applicable calculation, including the lower-ceiling rule for SMEs, and distinguish the separate GPAI regime.'],
      ['Practical example', 'For a hiring shortlist system used in the EU, assess Annex III and the Article 6 tests against the actual intended use. Keep the reasoning, operator roles, open legal questions and dates in the inventory. Recording those facts is a recommended practice.'],
      ['Build an applicability record', [
        'Write the intended purpose in terms of the workflow. Ranking applicants for interview and formatting a candidate list support different decisions. Record how the system influences the outcome and who can override it.',
        'Check Article 5 first. Then record the Article 6 classification analysis and any applicable Article 50 transparency duties. If you rely on an Article 6 exception, check its conditions and documentation requirements in the consolidated text.',
        'For an in-scope high-risk use, map the provider and deployer responsibilities separately. For example, use Article 26 to identify how the deployer will follow instructions, assign human oversight and monitor operation.',
        'Record the relevant application date and any transitional exception against each obligation, along with an owner and the evidence or decision needed next.',
      ]],
      ['Limits', 'This orientation cannot classify a particular system or resolve overlapping employment, privacy and sector rules. Obtain qualified advice for your use case.'],
    ], [act, amendment]],
  ['gdpr', 'GDPR and AI', 'regulations', 'European Union', 'Binding law', ['Data governance', 'AI regulation'],
    'Map personal-data processing and identify where automated decision and impact assessment rules matter.',
    [
      ['Scope & applicability', 'Check territorial scope in Article 3 and map personal data through collection, development, inference and retention. Determine who decides the purposes and means and who processes data on their behalf.'],
      ['Requirements', 'Identify a lawful basis and apply the principles in Article 5. Article 22 addresses solely automated decisions with legal or similarly significant effects, subject to its exceptions and safeguards. Article 35 addresses processing likely to result in high risk.'],
      ['Practical example', 'For a model that recommends account closures, document where the final decision occurs and whether a reviewer can meaningfully challenge the recommendation. Assess what notices, impact assessments and safeguards are required.'],
      ['What to record before launch', [
        'Draw the path from inputs to storage, model calls, decisions and deletion. Include support access and any downstream processor. Identify which fields are necessary for the stated purpose.',
        'Observe the real review workflow. Can a reviewer see the underlying facts, challenge the model output and change the result before it affects someone? Record the role, authority and evidence of review.',
        'Document the Article 35 screening and any DPIA decision. If an Article 22 exception applies, identify the specific basis and safeguards with the privacy team.',
      ]],
      ['Limits', 'The applicable basis, safeguards and assessment depend on the processing, jurisdiction and facts. This guide covers selected provisions.'],
    ], [['Official GDPR text', 'https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng']]],
  ['hipaa', 'HIPAA and AI', 'regulations', 'United States', 'Binding law', ['Sector governance', 'Data governance'],
    'Start by identifying covered entities, business associates and electronic protected health information.',
    [
      ['Scope & applicability', 'HIPAA applies to covered entities and business associates. The Security Rule concerns electronic protected health information. Determine how the parties and data in a proposed AI workflow fit these definitions.'],
      ['Requirements', 'Apply applicable administrative, physical and technical safeguards. If a vendor is acting as a business associate, review the required written arrangement and safeguards with the privacy and security teams.'],
      ['Practical example', 'Before uploading patient notes to a summarisation service, trace storage, support access, downstream providers and deletion. Check which responsibilities are assigned in the contract and who verifies them.'],
      ['Review the actual workflow', [
        'Include prompts, generated summaries, telemetry, backups and support access when mapping where electronic protected health information can flow.',
        'Ask who can create, receive, maintain or transmit that information for the covered entity. Review the business associate status and contractual arrangements with the relevant privacy team.',
        'Use representative synthetic records to rehearse the workflow. Check role-based access, incident escalation and the retrieval or disposal process before approving real data.',
      ]],
      ['Limits', 'This is a Security Rule orientation. Privacy, breach notification, state law and other health data obligations may also apply.'],
    ], [['HHS Security Rule summary', 'https://www.hhs.gov/hipaa/for-professionals/security/laws-regulations/index.html'], ['HHS business associate provisions', 'https://www.hhs.gov/hipaa/for-professionals/covered-entities/sample-business-associate-agreement-provisions/index.html']]],
  ['iso-42001', 'ISO/IEC 42001', 'standards', 'International', 'Standard', ['International standards', 'Enterprise governance'],
    'Understand the scope of an AI management system and connect it to everyday governance.',
    [
      ['Scope & applicability', 'ISO/IEC 42001 specifies requirements for establishing, implementing, maintaining and continually improving an AI management system. It is relevant to organisations that provide or use products or services involving AI.'],
      ['Requirements & use', 'The requirements apply in the context of adopting the standard. Establish the management system scope and decide how ownership, risk treatment, monitoring and improvement will be maintained. Check any separate contractual or legal obligations.'],
      ['Practical example', 'For a customer support deployment, identify which teams, vendors and systems are within the management system scope. Record who owns follow-up when a control fails.'],
      ['Turn the scope into operating evidence', [
        'Record the scope boundary and its dependencies. For example, identify the team responsible for approved policy content and how it must notify the AI owner before a material policy change.',
        'Assign one owner per governance control, define the artifact that shows it operates and schedule a review. A control description should lead a reviewer to a decision record or test result.',
        'Run a review using a real change request. Follow the risk decision through action, retest and closure to see whether ownership works in practice.',
      ]],
      ['Limits', 'Use the licensed standard for requirements and seek a qualified provider for formal certification questions.'],
    ], [iso]],
  ['india-dpdp', 'India’s DPDP Act and AI', 'regulations', 'India', 'Binding law', ['Data governance', 'AI regulation'],
    'Map digital personal data in AI workflows and track the Act and Rules by phase.',
    [
      ['Scope & applicability', 'Section 3 covers specified processing of digital personal data in India and certain processing outside India connected with offering goods or services to people in India. Check statutory exclusions and how each party handles data.'],
      ['Requirements & dates', 'The Act was enacted in 2023 and the Rules were notified in 2025. Commencement is phased. Check the official commencement materials for the section and rule in question before relying on a deadline. Track grounds for processing, notices, safeguards and individual rights in your obligations register.'],
      ['Practical example', 'Before introducing a customer-service assistant, map whether prompts, retrieval stores and support logs contain digital personal data. Identify who determines purpose and means and document the intended retention period.'],
      ['Limits', 'Sector requirements and specific exemptions may affect the assessment. Seek qualified advice for individual deployments.'],
    ], [dpdp, rules]],
  ['iso-23894', 'ISO/IEC 23894', 'standards', 'International', 'Standard', ['International standards', 'AI risk management'],
    'Use AI-specific risk management guidance alongside your organisation’s existing risk process.',
    [
      ['Scope & applicability', 'ISO/IEC 23894 provides guidance on managing risks when developing, providing, deploying or using AI. Its public description emphasises integrating risk management into organisational activities.'],
      ['Recommended practice', 'Connect AI risk assessments to existing ownership, treatment and monitoring routines. Reassess when the intended use, operating context or affected population changes.'],
      ['Practical example', 'For a forecast used by two teams, record distinct consequences for stocking and staffing decisions. Have both teams review the thresholds used to trigger manual intervention.'],
      ['Limits', 'Consult the licensed standard for its full guidance. Applicability under a policy or contract depends on its wording.'],
    ], [['ISO/IEC 23894:2023', 'https://www.iso.org/standard/77304.html']]],
  ['nist-ai-rmf', 'NIST AI Risk Management Framework', 'standards', 'United States', 'Voluntary framework', ['AI risk management', 'Responsible AI'],
    'Use Govern, Map, Measure and Manage to organise risk decisions across the AI lifecycle.',
    [
      ['Scope & applicability', 'NIST AI RMF 1.0 is voluntary guidance for organisations designing, developing, deploying or using AI. Tailor its outcomes to the use case and risk.'],
      ['Recommended practices', 'Use Govern for ownership and risk culture, Map for context and impacts, Measure for assessment, and Manage for prioritising and treating risk. Revisit these activities as the system changes.'],
      ['Practical example', 'For a support assistant, map affected customers and failure modes, measure misleading replies, assign an escalation threshold and review the residual risk with the owner.'],
      ['Work through the four functions', [
        'Govern: name a business approver, technical owner and escalation lead. Confirm the escalation lead can pause operation.',
        'Map: document why the assistant exists, who could be harmed by an incorrect answer and where human review occurs.',
        'Measure: test routine cases and exceptions separately. Track the reviewed version, sample limitations and severity of failures alongside the aggregate outcome.',
        'Manage: decide what ships, what stays restricted and what triggers review. Preserve the identity of the person who accepts residual risk and the date the decision expires.',
      ]],
      ['Limits', 'A mapping to the framework cannot establish legal compliance. Check the publisher for revisions and related profiles.'],
    ], [nist]],
  ['soc-2', 'SOC 2 and AI service providers', 'standards', 'United States', 'Attestation framework', ['AI assurance', 'Third-party AI risk'],
    'Read the scope, criteria and exceptions in a service organisation’s SOC 2 report.',
    [
      ['Scope & applicability', 'SOC 2 is an attestation examination of controls at a service organisation against applicable trust services criteria. The usefulness of a report depends on the service, period and criteria covered.'],
      ['Contractual use', 'A customer may require a report as part of procurement. Check the actual contract, system description, complementary customer controls and treatment of subservice organisations.'],
      ['Practical example', 'If an AI vendor supplies a report, check that it covers the product and operating environment your team plans to use. Assign ownership for any complementary controls your organisation must operate.'],
      ['Review the report before accepting assurance', [
        'Match the service name, environment, relevant criteria and report date or period to your proposed deployment. Record coverage gaps in the vendor assessment.',
        'Read the system description and applicable exceptions. Give an owner to complementary controls your team must operate, such as provisioning authorised administrators.',
        'Ask how any out-of-scope subservice providers are assessed. Request separate evidence for AI-specific questions such as model changes or evaluation quality when the SOC 2 report does not address them.',
      ]],
      ['Limits', 'A SOC 2 report is an attestation, with a defined scope and point in time or period. Use a qualified CPA for formal examination questions.'],
    ], [['AICPA SOC engagements overview', 'https://www.aicpa-cima.com/resources/download/soc-for-service-organizations-engagements-overview'], ['AICPA description criteria', 'https://www.aicpa-cima.com/resources/download/get-description-criteria-for-your-organizations-soc-2-r-report']]],
  ['readiness-gates', 'Governance readiness decision gates', 'topics', 'International', 'Recommended practice', ['AI governance', 'AI security', 'Agentic AI governance', 'AI assurance', 'Enterprise governance'],
    'Decide what evidence and authorisation a system needs before it can move to the next stage.',
    [
      ['Scope & applicability', 'Use these decision gates when a system first enters review, moves into a pilot, enters production or changes materially. Scale the evidence to the likely impact and level of autonomy.'],
      ['Recommended practice', 'At intake, record the owner and intended use. Before a pilot, agree evaluation criteria and limits. Before release, record evidence, unresolved risks and the approving role. After release, assign monitoring, incident response and rollback authority.'],
      ['Practical example', 'For an assistant that can update customer records, restrict the pilot to simulated records and require human approval before any production write. Test that a reviewer can pause use and recover the previous record.'],
      ['Limits', 'This is a Spanforge educational method informed by NIST AI RMF 1.0. Gate decisions depend on the organisation’s obligations and risk appetite.'],
    ], [nist, ['OWASP Agentic AI risk guidance', 'https://genai.owasp.org/agentic-applications-2026/asi02-tool-misuse-and-exploitation/']]],
  ['trust-method', 'The T.R.U.S.T. review method', 'topics', 'International', 'Recommended practice', ['AI governance', 'Responsible AI', 'AI assurance'],
    'Structure a governance review around affected people, accountability and decision evidence.',
    [
      ['Scope & applicability', 'T.R.U.S.T. is a Spanforge discussion method for use-case review. Apply the questions before launch and when a material change affects users, risks or oversight. Record the evidence and the open questions behind each decision.'],
      ['Transparency', 'What do affected people need to understand about the system’s role, capabilities and limits? Check whether the information is available where decisions occur.'],
      ['Responsibility', 'Who approves the system, monitors its reliability and owns intervention when it fails? Walk through a decision with the assigned roles.'],
      ['User rights', 'What notice, review or recourse applies? Verify that the relevant channel works for the people who need it.'],
      ['Safety and security', 'Which business or technical safeguards address the material failure scenarios? Review permissions and intervention paths and examine evidence from testing.'],
      ['Traceability', 'Can a reviewer reconstruct the basis for a material decision? Define the records needed and apply appropriate access and retention limits.'],
      ['Practical example', 'For a support assistant, test whether a customer can reach a person, an authorised reviewer can pause automated replies, and the team can identify which release produced a disputed recommendation.'],
      ['Limits', 'This method is a starting point for discussion. Use applicable laws, standards, contractual terms and organisational policies to set the actual requirements.'],
    ], [nist]],
].map(([slug, title, category, jurisdiction, type, topics, summary, sections, sources]) => ({
  slug, title, category, jurisdiction, type, topics, summary, sections, sources, reviewed, audience: 'Governance and risk teams', level: 'Foundational', href: '/knowledge/' + category + '/' + slug,
}))

export const glossary = [
  ['AI inventory', 'A maintained record of AI use cases, their owners, purpose and current status.'],
  ['Control', 'A measure intended to modify a risk or support an objective.'],
  ['Deployer', 'For the EU AI Act, a party using an AI system under its authority, excluding personal non-professional use. See Article 3 for the legal definition.'],
  ['Human oversight', 'The arrangements that give people enough time, information, authority and means to intervene.'],
  ['Provider', 'For the EU AI Act, a party that develops or has developed a system or general-purpose AI model and places it on the market, or puts the system into service, under its own name or trademark. See Article 3.'],
  ['Residual risk', 'The risk remaining after treatment measures are applied.'],
  ['Risk owner', 'The person or role accountable for managing a particular risk.'],
  ['Traceability', 'The ability to connect a decision to its inputs, evidence, rationale and accountable owner.'],
]
