import { act, amendment, nist, iso, reviewed } from './knowledge'

export const publications = [
  {
    slug: 'governance-evidence-across-frameworks', title: 'What governance evidence can teams reuse?',
    type: 'Comparative analysis', summary: 'A document-based comparison of evidence needs across the EU AI Act, NIST AI RMF and ISO/IEC 42001.',
    date: reviewed, revised: reviewed, sources: [act, nist, iso],
    sections: [
      ['Research question', 'Which governance records can support more than one framework while retaining the context necessary for each?'],
      ['Method', 'Compare AI Act Articles 9, 11 and 14, the NIST AI RMF Core and the ISO public description of its management system standard. Group their purposes into risk records, oversight and review. This is a qualitative reading of published texts.'],
      ['Findings', 'Teams can reuse records about a system’s intended use, assessed risks and decisions if they preserve version, owner, rationale and evidence links. The legal purpose and detail expected of technical documentation under the AI Act differ from a risk record used in a voluntary framework. The ISO public description supports the management-system comparison at a high level.'],
      ['What survives reuse', [
        'Intended use and limits: the same description can inform a NIST Map exercise and the starting point for technical documentation. A general inventory entry still needs the system details and exclusions relevant to the particular requirement.',
        'Risk treatment: one identifier can connect a hazard, evaluation result and release decision. Keep the results and acceptance criteria with it so a reviewer can tell which system version and risk were actually tested.',
        'Oversight: a roster shows who was assigned. A rehearsal record or observed intervention shows what those people could do, under what conditions and with which system permissions.',
      ]],
      ['Worked comparison', 'A draft-only support assistant is approved for one queue. The inventory entry states its purpose, queue and version. The risk register links to a rehearsal that shows the duty lead can pause the assistant. A risk reviewer can use those records to evaluate the pilot decision. A team preparing formal technical documentation still needs to check the applicable documentation requirements and record where further evidence lives.'],
      ['Limitations', 'This comparison uses public materials and selected EU provisions. It gives no clause-by-clause ISO mapping, compliance finding or estimate of how often organisations reuse evidence.'],
    ],
  },
  {
    slug: 'eu-ai-act-high-risk-timeline', title: 'How the 2026 amendment changes the EU AI Act timeline',
    type: 'Legislative summary', summary: 'A close reading of the amended application dates for selected high-risk provisions.',
    date: reviewed, revised: reviewed, sources: [act, amendment],
    sections: [
      ['Question', 'Which dates should teams revisit after the 2026 Digital Omnibus on AI?'],
      ['Method', 'Compare Article 113 in the original act with the amendment and the consolidated text. Trace the referenced classification pathways in Article 6.'],
      ['Findings', 'The general date remains 2 August 2026. The amendment sets later dates for Chapter III Sections 1–3, with the Article 6(5) exception. Annex III systems under Article 6(2) are scheduled for 2 December 2027, and Annex I systems under Article 6(1) for 2 August 2028. Transition rules also warrant a separate check.'],
      ['How to update a regulatory tracker', [
        'Record the affected Chapter III provision and the Article 6 pathway that determines the date. Keep the role, intended use and rationale with the date.',
        'Track other provisions separately. A revised high-risk date is only one entry in a broader obligations record that may include prohibitions, transparency and transition rules.',
        'Mark the change as enacted and cite Regulation (EU) 2026/1744 and the consolidated Article 113. Keep a history of previous dates so reviewers can reconcile older project plans.',
      ]],
      ['Limitations', 'This summary concerns the timing provisions reviewed. Its application to an individual system requires a separate classification and applicability assessment.'],
    ],
  },
  {
    slug: 'six-questions-before-ai-kickoff', title: 'Six questions every AI project should answer before kick-off',
    type: 'Practitioner commentary', summary: 'A five-minute discovery review can reveal which decisions need more work before an AI pilot is approved.',
    date: '2026-03-03', revised: reviewed, sources: [nist],
    sections: [
      ['Purpose', 'Use this discussion in project intake. Ask the sponsor and delivery team to answer together, write down what is still unknown and agree who will resolve each open question. This is a revised version of Spanforge’s original discovery article.'],
      ['The six questions', [
        'Why use AI here? Compare the proposed approach with a simpler baseline, such as search, a rule or a manual review. Agree which outcome would justify the added uncertainty.',
        'What data can we actually use? Verify access, rights, coverage and freshness before assuming that historical records can support the new workflow.',
        'Who can decide and intervene? Name the sponsor, delivery owner and reviewer. Give someone authority to restrict or pause use.',
        'How will we recognise failure? Define high-consequence examples, the acceptance thresholds and what changes after launch are worth monitoring.',
        'What must we show a reviewer? Identify which obligations or policies apply and collect the artifacts supporting each material decision.',
        'What will release cost to operate? Budget for human review, monitoring, escalation and incident recovery alongside build cost.',
      ]],
      ['Example', 'A team proposes using AI to approve routine refunds. A rule already handles clear cases. The team tests a draft-only assistant for ambiguous requests instead. Before trialling it, they agree who approves recommendations, how disputed cases are handled and which outcomes would justify expanding the pilot.'],
      ['Basis and limitations', 'These prompts are Spanforge’s practitioner interpretation, informed by the NIST AI RMF. Add sector, organisational and legal checks appropriate to the actual use.'],
    ],
  },
].map(item => ({ ...item, href: '/research/' + item.slug }))
