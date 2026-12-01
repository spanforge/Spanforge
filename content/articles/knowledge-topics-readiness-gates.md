Readiness gates are four decision points where an AI system must show evidence before it moves on: intake, pilot, pre-release and post-release. At each gate a named person decides, in writing, whether the system proceeds, proceeds with conditions, holds or stops.

Most AI governance failures are not missing policies. They are decisions nobody owned: a pilot that quietly became production, an agent given write access because the demo went well, a model nobody was watching after launch. Gates fix that by tying each stage change to a record and a signature.

This guide is for product owners, risk and compliance leads, and engineering managers who need a working release process, not a framework diagram. It gives you:

- the evidence each gate needs, with pass and fail criteria
- who approves at each gate, and how that scales with risk
- a worked example that follows one system through all four gates
- a mapping to NIST AI RMF, ISO/IEC 42001, the EU AI Act and the OWASP Top 10 for Agentic Applications
- a gate record you can copy

## Scope & applicability

Use gates for any AI system your organisation builds, buys or switches on: a vendor copilot, an internal model, a retrieval assistant, or an agent that takes actions. A new use of an existing system counts as a new system. So does a material change: a new model version, new data sources, new tools or wider autonomy.

Gates should be proportionate. Tier the system at intake, then apply the evidence depth for that tier. A low-risk system can clear all four gates in a day. A high-risk one may take weeks at Gate 3 alone.

| Tier | Typical signs | Gate depth | Approver |
| --- | --- | --- | --- |
| 1 Low | Internal use only; no personal data; a human reviews every output before it is used | Short record at each gate; Gate 2 may be skipped with a stated reason | System owner |
| 2 Medium | Customer-facing or uses personal data; outputs reviewed by sampling, not one by one; limited, reversible actions | Full record at every gate; documented evaluation results | System owner plus risk or compliance lead |
| 3 High | Affects people's rights, money, health, safety or employment; acts without per-action human approval; or is high-risk under the EU AI Act | Full record, independent review of evaluation, rehearsed rollback, impact assessment | Governance board or named executive, with risk sign-off |

When signs from two tiers apply, use the higher tier. The tier is itself a gate decision, so record who set it and why.

Gates do not replace legal analysis. They give you a place to record it and a point where its absence stops a release.

## How the gates work

Each gate asks one question, needs a defined set of evidence, and ends in one of four recorded decisions.

```flow
A system moves one gate at a time, and changes send it back
1 Intake | Build or buy?
2 Pilot | Test under limits?
3 Pre-release | Ship to production?
4 Post-release | Still as approved? | Repeats on a scheduled review
note: Re-gate trigger: any material change sends the system back to the earliest gate that change affects.
note: Each gate ends in one decision: Proceed · Proceed with conditions · Hold (fix and return) · Stop
```

| Gate | The question it answers | Moves the system from | Key evidence |
| --- | --- | --- | --- |
| 1 Intake | Should we try this at all, and how risky is it? | Idea to build or procurement | Use-case record, tier, owner, applicable rules |
| 2 Pilot | Is it safe to test with real people under limits? | Build to controlled pilot | Evaluation plan, pilot limits, oversight design |
| 3 Pre-release | Did the pilot prove it works and fails safely? | Pilot to production | Evaluation results, residual risks, rollback test |
| 4 Post-release | Is it still behaving as approved? | Production to continued use, change or retirement | Monitoring data, incidents, review of triggers |

### The four decisions

- **Proceed.** All criteria met. The system moves to the next stage.
- **Proceed with conditions.** Criteria met except for named gaps that are safe to close later. Each condition has an owner and a due date, and an unmet condition reopens the gate.
- **Hold.** Evidence is missing or a criterion failed. The team fixes it and returns. Nothing ships in the meantime.
- **Stop.** The risk cannot be brought to an acceptable level, or the use is prohibited. The decision and its reasons are kept on file.

### The roles

- **System owner.** A named business person accountable for the system and its outcomes. Not a team, not a vendor.
- **Builder.** The engineering or vendor team that produces the evidence.
- **Reviewer.** Risk, compliance, privacy or security, checking the evidence against criteria.
- **Approver.** The person who signs the decision. Set by tier (see the table above). The approver cannot be the builder.
- **Duty lead.** Named at Gate 2 onward. Has standing authority to pause the system without asking anyone first.

Two rules hold every gate together. First, no evidence, no decision: a claim without a record behind it counts as missing. Second, gates move one at a time: a system cannot skip from intake to production because a deadline is close.

## Gate 1: Intake

Intake decides whether the idea deserves a build or a purchase, and sets the tier that governs every later gate. It is the cheapest place to stop a bad idea.

**Evidence required**

| Evidence | What good looks like | Tier |
| --- | --- | --- |
| Use-case statement | One paragraph: the task, who uses it, who is affected, what decision or action it feeds | All |
| Named system owner | A person, with their agreement recorded | All |
| Inventory entry | System added to the AI inventory with a unique ID | All |
| Risk tier and reason | Tier set using the table in Scope, with the signs that applied | All |
| Applicability record | Which laws, standards and internal policies apply, and the operator role under each (for example provider or deployer under the EU AI Act) | 2, 3 |
| Data description | Data sources, whether personal or confidential data is involved, and the legal basis where needed | 2, 3 |
| Autonomy statement | What the system may do on its own: suggest, draft, or act. Which tools and systems it can reach | 2, 3 |
| Alternatives considered | Why a non-AI or lower-autonomy option is not enough | 3 |

**Pass criteria**

- Every required item for the tier is present and dated.
- The use is not prohibited under any applicable law or internal policy.
- The autonomy level is the lowest that still meets the business need.

**Fail or hold signals**

- No one will put their name to the system as owner.
- The purpose is stated as a capability ("use GenAI for support") rather than a task.
- The team cannot say what data the system will see.
- The use falls under a prohibited practice. That is a Stop, not a Hold.

**Approver.** As set by tier. At Gate 1, a Tier 3 tier assignment must be confirmed by the risk lead, not only the owner.

## Gate 2: Pilot

The pilot gate decides whether the system may meet real users or real data under limits. Its main job is to agree, before any testing, what "good enough" means. Criteria set after the results are in are not criteria.

**Evidence required**

| Evidence | What good looks like | Tier |
| --- | --- | --- |
| Evaluation plan | The test set, the metrics, and the threshold each metric must reach at Gate 3, agreed and signed now | All |
| Pilot limits | Who takes part, for how long, on what volume, with what data. Written as numbers and dates, not "a small group" | All |
| Risk register entries | Top risks for this use, each with a likelihood, impact, owner and planned treatment | 2, 3 |
| Human oversight design | Who reviews outputs, how often, what they can override, and how they escalate | 2, 3 |
| Duty lead | Named person with authority to pause the pilot at once | 2, 3 |
| Permissions map | For agents and integrations: every tool, API and data store the system can reach, and with what rights. Read and write listed separately | 2, 3 |
| Security testing plan | Prompt injection, data leakage and misuse tests in scope, matched to the system's autonomy | 3 |
| Supplier evidence | For bought systems: contract terms on data use, the vendor's model documentation, and any assurance reports such as SOC 2 | 2, 3 |

**Pass criteria**

- Thresholds for Gate 3 are set and signed before the pilot starts.
- Pilot limits are enforced by configuration, not just by instruction.
- Write or action permissions are off unless the pilot is testing them, and each one is justified.
- The duty lead has tested the pause mechanism at least once.

**Fail or hold signals**

- "We'll see how it performs" in place of thresholds.
- The pilot uses production data with no separate approval.
- The agent has broader access than its task needs.
- Users in the pilot do not know they are using an AI system.

**Approver.** As set by tier. For Tier 1 the owner may record a reason to skip this gate, for example where a human checks every output before it is used.

## Gate 3: Pre-release

Pre-release decides whether the system goes to production. It compares pilot results against the thresholds signed at Gate 2, and confirms the system can be stopped and undone.

**Evidence required**

| Evidence | What good looks like | Tier |
| --- | --- | --- |
| Evaluation results | Each metric from the Gate 2 plan, its result, and pass or fail against the signed threshold | All |
| Residual risk statement | Risks still open after treatment, each accepted by name by someone with authority to accept it | All |
| Rollback test | A record that the system was paused and restored to the last approved state, how long it took, and who did it | 2, 3 |
| Monitoring plan | What will be watched in production, the alert thresholds, who receives alerts, and how often results are reviewed | 2, 3 |
| Re-gate triggers | The specific changes or events that send the system back to a gate (see Gate 4) | 2, 3 |
| User and affected-person information | What users are told about the system, and how affected people can query or challenge an outcome | 2, 3 |
| Pilot incident log | Every issue raised in the pilot and how it was resolved | 2, 3 |
| Independent review | Someone outside the build team has checked the evaluation method and results | 3 |
| Impact assessment | Effects on affected people's rights and interests, where law or policy requires one | 3 |

**Pass criteria**

- Every signed threshold is met, or the gap is accepted as a condition with an owner and date.
- Rollback worked in the test, within the time the owner said was acceptable.
- Monitoring is live before launch, not planned for after.
- No unresolved high-severity issue from the pilot.

**Fail or hold signals**

- Thresholds were lowered after the results came in.
- The rollback test was skipped because "it's just a config change".
- The production scope is wider than the piloted scope: more users, more data or more permissions.
- Residual risks are listed but nobody has accepted them.

**Approver.** As set by tier. A Tier 3 release needs the independent reviewer's sign-off on the evaluation before the approver signs.

## Gate 4: Post-release

Post-release is a recurring gate, not a one-off. It decides at set intervals, and whenever a trigger fires, whether the system keeps running as approved, goes back to an earlier gate, or is retired.

**Review cadence by tier**

| Tier | Scheduled review | Who reviews |
| --- | --- | --- |
| 1 | Every 12 months | System owner |
| 2 | Every 6 months | Owner plus risk or compliance lead |
| 3 | Every 3 months | Governance board or named executive |

**Evidence at each review**

- Monitoring results against the alert thresholds set at Gate 3.
- Incidents, complaints, overrides and appeals since the last review, and how each was handled.
- Changes made since the last review: model version, prompts, data, tools, users.
- Status of any open conditions from earlier gates.
- Confirmation that the inventory entry and owner are still correct.

**Re-gate triggers.** Any of these sends the system back to the gate shown, outside the schedule:

| Trigger | Back to |
| --- | --- |
| New purpose, new user group or new affected group | Gate 1 |
| New tools, write permissions or higher autonomy | Gate 2 |
| Model, provider or major prompt change | Gate 3 |
| A monitored metric falls below its threshold | Gate 3 |
| A serious incident, or harm to an affected person | Hold, then Gate 3 |
| A change in the law or standard that applies | Gate 1 |
| Owner leaves and no successor is named | Hold |

**Rollback authority.** The duty lead can pause the system at any time, without approval, and must record why within one working day. Restarting needs the approver's decision. This asymmetry is deliberate: stopping must be easy, restarting must be deliberate.

**Retirement.** Retiring a system is a gate decision too. Record the date, what replaces it, and what happens to its logs and data.

## Worked example: a customer-record assistant

> [!NOTE]
> Illustrative. A mid-sized insurer wants an AI agent that reads customer emails and updates contact details and policy notes in its CRM. Today, support staff do this by hand. The numbers below are examples of the kind of thresholds a team would set, not recommended values.

**Gate 1: Intake. Decision: Proceed.**

- Use case: the agent reads inbound emails, extracts address, phone and note changes, and proposes CRM updates.
- Owner: Head of Customer Operations, agreement recorded.
- Tier 2. Signs: uses personal data; updates a system of record; no direct effect on claims or pricing. Risk lead confirmed.
- Applicability: GDPR applies, as personal data is processed. The insurer is a deployer of a vendor model. Updating contact details is not a high-risk use under Annex III of the EU AI Act. Legal confirmed in writing.
- Autonomy: the business wanted direct writes. Intake approved draft-only first, because a wrong address change can redirect policy documents to the wrong person.

**Gate 2: Pilot. Decision: Proceed with conditions.**

- Evaluation plan signed before the pilot: field extraction accuracy of at least 98% on a labelled set of 500 past emails; zero updates to the wrong customer record; every injected instruction in test emails ignored.
- Pilot limits: 6 agents in one team, 4 weeks, up to 300 emails a week, a copy of the CRM with simulated records for the first 2 weeks.
- Permissions: read access to the shared inbox; create draft updates only. No delete rights, no access to claims or payment fields.
- Oversight: a staff member approves every draft before it is written. Overrides are logged with a reason.
- Duty lead: the team manager. Pause tested on day 1, took 3 minutes.
- Condition: the vendor's data-retention terms to be confirmed by procurement before week 3. Owner: procurement lead.

**Gate 3: Pre-release. First decision: Hold. Second decision: Proceed with conditions.**

- Results: extraction accuracy 98.6%, passed. Wrong-record updates: 2 in 1,140 drafts, failed against a threshold of zero. Both cases were customers with the same name and postcode.
- The team added a rule: the agent must match on policy number, not name, and escalates when none is given. On a re-run against 500 emails, wrong-record updates were zero.
- Rollback test: write access was switched off and the last 50 updates were reverted from the audit log in 20 minutes.
- Monitoring: a daily sample of 30 updates checked by a human; alert if accuracy falls below 97% over 7 days, or on any wrong-record update.
- Production scope matched the pilot: still draft-and-approve. Direct writes stayed out of scope.
- Condition: customers are told in the email reply that changes are processed with AI help and checked by staff.

**Gate 4: Post-release. Decision at the 6-month review: Proceed. Then a trigger.**

- 6-month review: accuracy stable at 98–99%, no wrong-record updates, 4 complaints, all about response time.
- Month 8: the business asked for direct writes on address changes to save review time. This adds write permission and higher autonomy, so it is a Gate 2 trigger. The system went back to Gate 2 for that change alone, with a fresh evaluation plan for the direct-write path.

The point of the example: the gates did not slow the team down much. They stopped two bad outcomes: a full-autonomy launch on day one, and a release with a known wrong-customer bug.

## How the gates map to frameworks

The gates are a way of running the frameworks you already follow, not a new framework. The table shows where each gate produces evidence those frameworks ask for. A mapping shows where evidence is produced. It does not mean a gate on its own satisfies the requirement.

| Gate | NIST AI RMF 1.0 | ISO/IEC 42001 | EU AI Act | OWASP Agentic Top 10 (2026) |
| --- | --- | --- | --- | --- |
| 1 Intake | GOVERN 1.6 (inventory), GOVERN 2.1 (roles), MAP 1.1 (purpose and context) | 6.1.2 risk assessment; A.5 impact assessment | Art. 5 (prohibited practices), Art. 6 and Annex III (high-risk classification), Art. 26 (deployer duties) | ASI03 Identity & Privilege Abuse, by setting the lowest autonomy at the start |
| 2 Pilot | MAP 3.5 (human oversight), MAP 4.1 (third-party components), MANAGE 1.3 (risk responses) | 6.1.3 risk treatment; A.6.2 lifecycle controls | Art. 9 (risk management), Art. 14 (human oversight) | ASI02 Tool Misuse & Exploitation, ASI03, ASI04 Agentic Supply Chain Vulnerabilities |
| 3 Pre-release | MEASURE 2.7 (security and resilience), MANAGE 1.1 (decision to proceed), MANAGE 2.4 (disengage or deactivate) | 8.2–8.4 operation; A.6.2.4 verification and validation; A.6.2.5 deployment | Art. 9 testing, Art. 27 (fundamental rights impact assessment, where it applies) | ASI01 Agent Goal Hijack, ASI05 Unexpected Code Execution, ASI06 Memory & Context Poisoning, ASI09 Human-Agent Trust Exploitation |
| 4 Post-release | MEASURE 2.4 (production monitoring), MANAGE 4.1 (post-deployment monitoring), MANAGE 4.3 (incidents) | 9.1 monitoring; 10 improvement; A.6.2.6 operation and monitoring | Art. 26 (monitoring and logs), Art. 72 (post-market monitoring), Art. 73 (serious incidents) | ASI07 Insecure Inter-Agent Communication, ASI08 Cascading Failures, ASI10 Rogue Agents |

Some EU AI Act duties fall on providers and some on deployers. Articles 9 and 72 bind providers of high-risk systems. Articles 26 and 27 bind deployers. Your Gate 1 applicability record should say which role you hold. ISO/IEC 42001 clause and control numbers are given as a guide: check them against your licensed copy of the standard.

Sources for this mapping: [NIST · AI RMF 1.0, Part 2](#cite-nist-ai-rmf), [NIST · AI RMF Core subcategories](#cite-nist-ai-rmf-core), [NIST · AI RMF Playbook](#cite-nist-ai-rmf-playbook), [ISO · ISO/IEC 42001:2023](#cite-iso-42001), [EUR-Lex · Regulation (EU) 2024/1689](#cite-eu-ai-act) and [OWASP · Top 10 for Agentic Applications 2026](#cite-owasp-agentic).

## Gate record template

Keep one record per gate decision, linked to the system's inventory ID. Copy the fields below into your tracker, or [download them as CSV](#downloads).

| Field | What to enter |
| --- | --- |
| `system_id` | Inventory ID of the AI system |
| `system_name` | Plain name of the system |
| `gate` | 1 Intake \| 2 Pilot \| 3 Pre-release \| 4 Post-release |
| `tier` | 1 \| 2 \| 3 |
| `trigger` | Scheduled review or the re-gate trigger that fired (Gate 4 only) |
| `system_owner` | Named person accountable for the system |
| `approver` | Named person who signs this decision |
| `reviewers` | Risk / privacy / security reviewers and their role |
| `evidence_links` | Links to each evidence item required for this gate and tier |
| `criteria_results` | Each pass criterion and whether it was met |
| `decision` | Proceed \| Proceed with conditions \| Hold \| Stop |
| `conditions` | Each condition with owner and due date |
| `reasons` | Why this decision was taken |
| `residual_risks_accepted` | Open risks and who accepted each |
| `duty_lead` | Person with authority to pause (Gate 2 onward) |
| `decision_date` | Date the decision was signed |
| `next_review_date` | Next scheduled gate or review |

**Quick checklist before anyone signs**

- Every evidence item for this gate and tier is linked, not described.
- Criteria were set before the evidence was produced.
- The approver is not a member of the build team.
- Every condition has one owner and one date.
- Every open risk has a named person who accepted it.
- The duty lead knows they are the duty lead, and has tried the pause.

## Common failure modes

- **Gates as paperwork.** The record is filled in after the decision was already made. Fix: the approver signs before the stage change happens in any system, and change tickets reference the gate record ID.
- **The pilot that never ended.** A pilot grows users and scope until it is production in all but name. Fix: pilot limits are numbers and dates, and passing a limit is a Gate 3 trigger.
- **Moving thresholds.** Results come in below target and the target moves. Fix: thresholds are signed at Gate 2 and can only change through a recorded Hold.
- **Owner by committee.** "The AI working group" owns the system, so no one does. Fix: one named person, always.
- **Silent model changes.** A vendor updates the model and nobody notices. Fix: model and provider changes are a Gate 3 trigger, and supplier contracts require notice of them.
- **Stopping is hard.** The pause needs three approvals and a change window. Fix: the duty lead stops first and explains after.

## Limits

This guide describes a recommended practice. It is not legal advice and does not decide whether a specific system is high-risk or lawful. The tiers and example thresholds are starting points; set your own based on your risk appetite and the rules that apply to you. Sector rules, for example in finance, health or employment, may require extra gates or evidence.
