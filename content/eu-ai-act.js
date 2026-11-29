const serviceDesk = 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-'

export const euObligations = [
  ['Providers and deployers', 4, 'Take measures to support AI literacy in context.', 'Chapter I phase began 2 Feb 2025. Read the amended text.', 'Role-based training plan and attendance or exercise records.'],
  ['Operators in scope', 5, 'Screen for prohibited practices before approving a use.', 'Most from 2 Feb 2025. Specified new provisions from 2 Dec 2026.', 'Use-case screening and documented rationale.'],
  ['Providers of high-risk systems', 11, 'Prepare and maintain technical documentation.', '2 Dec 2027 for Article 6(2) / Annex III. 2 Aug 2028 for Article 6(1) / Annex I.', 'Versioned technical file and references to Annex IV material.'],
  ['Deployers of high-risk systems', 26, 'Follow instructions, assign competent human oversight and monitor operation.', '2 Dec 2027 for Article 6(2) / Annex III. 2 Aug 2028 for Article 6(1) / Annex I.', 'Instructions reviewed, oversight assignment, monitoring and incident records.'],
  ['Providers or deployers, by paragraph', 50, 'Assess relevant interaction, disclosure or marking duties.', 'Generally from 2 Aug 2026. Check transitional provisions.', 'Interface disclosures, marking tests or a documented exception.'],
].map(([role, article, obligation, date, evidence]) => ({
  role, article, obligation, date, evidence, source: serviceDesk + article,
}))

export const hiringScenario = [
  'Define the use. A vendor supplies a tool that scores applications and recommends whom to interview. The employer uses its output in an EU recruitment process. Record how the scores influence decisions and who controls the intended purpose.',
  'Screen prohibitions, then assess Annex III point 4(a) and Article 6. Ranking applicants influences a selection decision, so investigate the high-risk pathway and document the analysis. Record the facts supporting any claimed exception and check whether profiling is involved.',
  'Map who does what. Confirm the vendor’s and employer’s operator roles, including any changes to intended purpose. Ask for the provider’s instructions and evidence for the intended workflow. The employer should document who can challenge a ranking and how monitoring and worker or candidate notices are handled where applicable.',
  'Review dates and decide. Record the Annex III Chapter III date together with any applicable transition rules. Rehearse a challenge to a ranking and record unresolved risks before making a deployment decision.',
]
