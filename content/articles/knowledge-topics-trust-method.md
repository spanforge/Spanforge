A T.R.U.S.T. review tests an AI use case through five lenses: **Transparency, Responsibility, User rights, Safety and security, Traceability**. Each lens asks what the people affected by the system need, and whether the evidence shows they will get it. The output is a review record with a finding per lens and a recommendation to the gate approver.

[Readiness gates](/knowledge/topics/readiness-gates) decide *when* a system may move forward. T.R.U.S.T. decides *what* the reviewer must check before that decision. Most review meetings drift into a tour of the technology. This method keeps the conversation on the people the system affects and on proof, not promises.

This guide is for risk, compliance and privacy reviewers, and for system owners preparing for a review. It gives you:

- the questions, evidence and red flags for each lens
- how to run a review in 60–90 minutes, and what comes out of it
- a worked example of one system reviewed through all five lenses
- a mapping to NIST AI RMF, ISO/IEC 42001 and the EU AI Act
- a review record you can copy

## Scope & applicability

Run a T.R.U.S.T. review on any AI use case before launch, and again after a material change. It applies to built, bought and agentic systems alike. The unit of review is the **use case**, not the model: the same model used for drafting emails and for screening job applicants needs two reviews.

**Where it fits with the readiness gates**

| Gate | T.R.U.S.T. review | Focus |
| --- | --- | --- |
| 1 Intake | Light: a 15-minute pass through the five lenses | Spot lenses that will be hard to satisfy; they shape the pilot design |
| 2 Pilot | Full, on the design | Are the right safeguards, notices and records planned? |
| 3 Pre-release | Full, on the evidence | Do pilot results show the safeguards actually work? |
| 4 Post-release | Focused, on what changed | Which lenses does the change or incident affect? |

**Depth by tier**

| Tier | Review depth | Reviewers |
| --- | --- | --- |
| 1 Low | Owner completes the record; reviewer spot-checks | One reviewer |
| 2 Medium | Full review meeting, evidence linked for every lens | Risk or compliance lead, plus privacy if personal data is used |
| 3 High | Full review, plus an independent reviewer and a walk-through with someone who represents affected people | Risk, privacy, security and legal; independent reviewer |

The review does not replace a legal assessment, a data protection impact assessment or a security test. It checks that those exist, that they cover this use case, and that their findings were acted on.

## The five lenses

Each lens has one core question, a short set of review questions, the evidence that answers them, and red flags that should stop the review.

```lenses
Five lenses, each asking what affected people need and checking the proof
T | Transparency | Do people know AI is involved, what it does, and its limits?
R | Responsibility | Is a named person behind every decision, and do they know it?
U | User rights | Can an affected person challenge the outcome and reach a human?
S | Safety and security | Is every serious failure guarded, with proof the safeguard works?
T | Traceability | Can a disputed decision be rebuilt months later?
```

### T — Transparency

**Core question:** Do the people who use or are affected by the system know an AI is involved, what it does, and where its limits are?

**Ask**

- Who needs to know AI is involved: users, affected people, staff who act on its output?
- Is that information shown at the point of use, not only in a policy page?
- Are the system's known limits stated in words a non-expert understands?
- Do staff who rely on its output know when not to trust it?

**Evidence:** screenshots or copy of user-facing notices; staff guidance or training material; a system description with stated limits (model card or equivalent).

**Red flags:** notice exists only in terms and conditions; AI-generated content presented as written by a person; limits known to the build team but not to users.

### R — Responsibility

**Core question:** Is there a named person for every decision the system's life depends on, and do they know it?

**Ask**

- Who owns the system, who approved it, and who monitors it day to day?
- Who can pause it, and have they done so in a test?
- When a staff member overrides the system, who reviews the overrides?
- For bought systems, what does the vendor commit to, and who manages that relationship?

**Evidence:** RACI or role list with names, not teams; gate records with signatures; duty lead assignment and pause test record; supplier contract terms.

**Red flags:** ownership assigned to a committee; the person who can pause the system does not know they can; no one reviews overrides.

### U — User rights

**Core question:** Can an affected person find out what happened, challenge it, and reach a human who can change the outcome?

**Ask**

- What notice, explanation, review or appeal rights apply, under law or policy?
- Can an affected person reach a human, and how long does it take?
- Does the human reviewer have the authority and information to change the outcome?
- Do the channels work for the people who need them, including those with low digital access or a different language?

**Evidence:** list of applicable rights from the applicability record; a tested end-to-end appeal or escalation path; response-time data from the pilot; accessibility check of the channel.

**Red flags:** "contact support" with no route to someone who can overturn the decision; reviewers who only see the AI's output, not the underlying facts; an appeal path nobody has tried.

### S — Safety and security

**Core question:** For each way the system could fail badly, is there a safeguard, and is there proof it works?

**Ask**

- What are the three to five failure scenarios that would cause real harm?
- For each, what business safeguard (human review, limits, approvals) and technical safeguard (filters, permissions, monitoring) applies?
- What can the system read, write or trigger, and is each permission needed?
- Has it been tested against misuse: prompt injection, data leakage, unsafe actions?

**Evidence:** failure scenarios in the risk register with treatments; permissions map; evaluation and security test results against signed thresholds; rollback test record.

**Red flags:** safeguards described but not tested; write or action permissions broader than the task; no scenario for misuse, only for accidental error.

### T — Traceability

**Core question:** If a decision is disputed six months from now, can a reviewer reconstruct what the system did and why?

**Ask**

- For a material output, can you identify the input, the model and prompt version, the data used, and any human action taken?
- How long are records kept, who can access them, and does that respect privacy rules?
- Can you tell which release of the system produced a given output?
- Are overrides and incidents recorded with reasons?

**Evidence:** logging specification; a sample trace for one real or test case, reconstructed end to end; retention and access policy; version history.

**Red flags:** logs that capture outputs but not inputs or versions; records kept forever by default; nobody has tried to reconstruct a case.

## Running a review

A full review takes 60–90 minutes of meeting time, if the evidence pack is ready beforehand. Most of the value is in preparation: a review that starts by asking for evidence is already a Hold.

**Roles**

- **System owner:** presents the use case and answers for it.
- **Lead reviewer:** runs the meeting, records findings, writes the recommendation.
- **Specialist reviewers:** privacy, security or legal, as the tier requires.
- **Builder:** answers technical questions; does not sign anything.
- **Gate approver:** receives the recommendation; does not need to attend.

**Steps**

1. **Prepare (owner, 3–5 days before).** Assemble the evidence pack: one link per evidence item, grouped by lens. Send it with the system's use-case statement and tier.
2. **Pre-read (reviewers, 1–2 days before).** Mark each lens as likely Met, Partly met or Not met, and note questions.
3. **Walk through one real decision (15 minutes).** Pick a realistic case and follow it from input to outcome, including what happens if the person affected disagrees. This surfaces gaps faster than any checklist.
4. **Go lens by lens (40–60 minutes).** For each lens: the core question, the evidence, the red flags. Record a rating and the reason in one or two sentences.
5. **Agree actions (10 minutes).** Each gap becomes an action with one owner and one date.
6. **Recommend (lead reviewer, within 2 working days).** Send the record and a recommendation to the gate approver.

**Ratings per lens**

| Rating | Meaning |
| --- | --- |
| Met | Evidence shows the core question is answered |
| Partly met | Answered, with gaps that can safely be closed later as conditions |
| Not met | Not answered, or a red flag is present |
| Not applicable | The lens does not apply; reason recorded (rare: most lenses apply to most systems) |

**Recommendation to the gate approver.** All lenses Met: recommend Proceed. Any Partly met: recommend Proceed with conditions, listing them. Any Not met: recommend Hold. A red flag that cannot be fixed, such as no lawful route to provide a required right, means recommending Stop.

## Worked example: a CV shortlisting assistant

> [!NOTE]
> Illustrative. An IT services firm in India wants a vendor AI tool that ranks CVs for roles at its Bengaluru office and at a client site in Germany. Recruiters would see a ranked shortlist instead of reading every CV. The review is at Gate 3, after a 6-week pilot.

The use case is **Tier 3**. Ranking job applicants is listed as high-risk in Annex III, point 4(a) of the EU AI Act for the German roles, and the firm acts as deployer. India's DPDP Act applies to the candidates' personal data.

| Lens | Rating | Finding |
| --- | --- | --- |
| Transparency | Partly met | Candidates are told AI is used, in the privacy notice only. The job advert and application form say nothing. Recruiters were trained on what the score means, but not on its known weaknesses with non-standard CVs. |
| Responsibility | Met | Head of Talent Acquisition owns the system. Duty lead named and pause tested. A senior recruiter reviews a weekly sample of overrides. Vendor contract names a support contact and model-change notice period. |
| User rights | Not met | A candidate who asks why they were rejected gets a template reply. No route exists to request human review of the ranking, and recruiters cannot see why the tool scored a CV low. |
| Safety and security | Partly met | Bias testing across gender and age bands passed the signed thresholds. Testing across universities found CVs from tier-2 and tier-3 colleges ranked lower for equal experience; the cause is not yet understood. Permissions are read-only. Prompt injection via hidden CV text was tested and blocked. |
| Traceability | Met | Each ranking logs the CV version, job description, model version and recruiter action. A disputed case from the pilot was reconstructed in 20 minutes. Logs are kept 12 months, then deleted. |

**Recommendation: Hold.**

User rights is Not met. For the German roles this blocks release: deployers of high-risk systems must assign human oversight to people with the authority and information to act, and affected people need a way to challenge outcomes.

Actions agreed:

- Add an AI notice to the job advert and application form. Owner: talent marketing lead. 2 weeks.
- Create a human-review request route for candidates, with a 10-working-day response target. Owner: system owner. 3 weeks.
- Get the vendor to show recruiters the top factors behind each score. Owner: procurement lead. 4 weeks.
- Investigate the college-tier gap; remove or reweight the feature causing it, then re-test. Owner: vendor, checked by the independent reviewer. 4 weeks.
- Add a recruiter guidance note on known weaknesses. Owner: talent acquisition trainer. 2 weeks.

The team returned 5 weeks later. Four actions were done. The college-tier gap was traced to a feature that weighted institution names; it was removed and the re-test passed. The review was re-rated Met on all five lenses, and the recommendation became Proceed.

The point of the example: the system worked technically. Three of five lenses were close to fine. The review still caught the two things most likely to cause real harm and legal exposure: a rejected candidate with no way to be heard, and a hidden bias against graduates of less-known colleges.

## How the lenses map to frameworks

Each lens gathers evidence that several frameworks ask for. The mapping shows where a lens produces that evidence; it does not mean a T.R.U.S.T. review on its own meets the requirement.

| Lens | NIST AI RMF 1.0 | ISO/IEC 42001 Annex A | EU AI Act | Data protection |
| --- | --- | --- | --- | --- |
| Transparency | MEASURE 2.8 (transparency and accountability), MEASURE 2.9 (explainability) | A.8 information for interested parties | Art. 13 (information to deployers), Art. 26(11) (informing affected people), Art. 50 (transparency for certain AI systems) | GDPR Art. 13–14 (information to data subjects) |
| Responsibility | GOVERN 2.1 (roles), MAP 3.5 (human oversight), MANAGE 2.4 (disengage or deactivate) | A.3 internal organisation and roles; A.10 third-party relationships | Art. 4 (AI literacy), Art. 14 (human oversight), Art. 26(2) (competent oversight staff) | DPDP Act: duties of the data fiduciary |
| User rights | GOVERN 5.1 (external feedback), MANAGE 4.1 (appeal and override) | A.5 impact assessment; A.8.5 information for interested parties | Art. 27 (fundamental rights impact assessment, where it applies), Art. 86 (right to explanation) | GDPR Art. 22 (automated decisions); DPDP Act ss. 11–13 (access, correction, grievance redressal) |
| Safety and security | MEASURE 2.6 (safety), MEASURE 2.7 (security and resilience), MEASURE 2.11 (fairness and bias) | A.6.2 lifecycle controls, including verification and validation | Art. 9 (risk management), Art. 10 (data and bias), Art. 15 (accuracy, robustness, cybersecurity) | GDPR Art. 32 (security of processing) |
| Traceability | MEASURE 2.8, MANAGE 4.1 (post-deployment monitoring), MANAGE 4.3 (incidents) | A.6.2.8 event logs; A.7 data for AI systems | Art. 12 (record-keeping), Art. 26(6) (deployers keep logs) | GDPR Art. 5(1)(e) (storage limitation) |

Some EU AI Act duties fall on providers (for example Articles 9, 10, 12, 13 and 15) and some on deployers (Articles 26 and 27). The applicability record from Gate 1 should say which role you hold. Check ISO/IEC 42001 control numbers against your licensed copy of the standard, and DPDP section numbers against the Act and Rules in force.

Sources for this mapping: [NIST · AI RMF 1.0, Part 2](#cite-nist-ai-rmf), [NIST · AI RMF Core subcategories](#cite-nist-ai-rmf-core), [ISO · ISO/IEC 42001:2023, Annex A](#cite-iso-42001), [EUR-Lex · Regulation (EU) 2024/1689](#cite-eu-ai-act), [EUR-Lex · Regulation (EU) 2016/679](#cite-gdpr), [India Code · DPDP Act, 2023, sections 11–13](#cite-dpdp-act) and [MeitY · DPDP Rules, 2025](#cite-dpdp-rules).

## Review record template

Keep one record per review, linked to the system's inventory ID and the gate record it feeds. Copy the fields below into your tracker, or [download them as CSV](#downloads).

| Field | What to enter |
| --- | --- |
| `system_id` | Inventory ID of the AI system |
| `use_case` | One-sentence use-case statement |
| `tier` | 1 \| 2 \| 3 |
| `gate` | Which readiness gate this review feeds |
| `review_date` | Date of the review meeting |
| `system_owner` | Named person accountable for the system |
| `lead_reviewer` | Named person who ran the review |
| `other_reviewers` | Names and roles |
| `case_walked_through` | The real decision traced in step 3 |
| `transparency_rating` | Met \| Partly met \| Not met \| Not applicable |
| `transparency_finding` | One or two sentences with evidence links |
| `responsibility_rating` | Met \| Partly met \| Not met \| Not applicable |
| `responsibility_finding` | One or two sentences with evidence links |
| `user_rights_rating` | Met \| Partly met \| Not met \| Not applicable |
| `user_rights_finding` | One or two sentences with evidence links |
| `safety_security_rating` | Met \| Partly met \| Not met \| Not applicable |
| `safety_security_finding` | One or two sentences with evidence links |
| `traceability_rating` | Met \| Partly met \| Not met \| Not applicable |
| `traceability_finding` | One or two sentences with evidence links |
| `red_flags` | Any red flags found and which lens |
| `actions` | Each action with one owner and one due date |
| `recommendation` | Proceed \| Proceed with conditions \| Hold \| Stop |
| `recommendation_reason` | Why |
| `sent_to_approver` | Approver name and date sent |

**Checklist before the meeting**

- Evidence pack sent at least 3 working days before, one link per item, grouped by lens.
- A real or realistic case is chosen for the walk-through.
- The reviewers needed for this tier are invited.
- Previous review actions, if any, show their status.

**Checklist before sending the recommendation**

- Every lens has a rating and a reason.
- Every Partly met or Not met has at least one action.
- Every action has one owner and one date.
- The recommendation follows the rating rule, or the reason for departing from it is written down.

## Common failure modes

- **Reviewing the model, not the use.** The vendor's model card is not a review. Fix: always review a named use case with named affected people.
- **The demo review.** The team shows the system working well and the meeting ends. Fix: walk through a case where it goes wrong, and one where the affected person disagrees.
- **User rights as a policy statement.** "Customers can contact us" is not a right. Fix: test the route end to end before rating the lens.
- **Ratings without reasons.** A column of ticks tells the approver nothing. Fix: one or two sentences and an evidence link per lens.
- **Actions with no owner.** "Team to improve notices" never happens. Fix: one person, one date, every time.
- **Reviewing once.** A system reviewed at launch and never again drifts. Fix: tie re-reviews to the Gate 4 triggers.

## Limits

This guide describes a recommended practice. It is not legal advice and does not decide whether a specific system is lawful or high-risk. The five lenses are a structure for review, not a complete list of requirements: actual obligations come from the laws, standards, contracts and policies that apply to you. Sector rules, for example in finance, health or employment, may require more.

## How this guide was written

This guide follows Spanforge's three rules: evidence, not essays; one worked system per topic; and a named author with sources and review dates. The worked example is illustrative and is not based on a real organisation. Framework references were checked against the sources below on the review date.
