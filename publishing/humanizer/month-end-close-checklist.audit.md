# Humanizer audit: month-end-close-checklist

Policy: plain-language-humanizer-2026-12-08. Skill commit: a32f24407364c74c812b43c15926d638bee1e072.
Source: CM25 sheet brief "Month-End Close Checklist". Before copy: publishing/humanizer/month-end-close-checklist.before.md (2,223 prose words, 237 sentences, average 9.38 words, estimated grade 4.09). Final reviewed copy: publishing/humanizer/month-end-close-checklist.md (2,313 prose words, 246 sentences, average 9.40 words, estimated grade 3.65, 0 sentences over 25 words).

## Pass 1: humanize (tells marked and edits made)

Read the whole draft section by section (all 8 headings). The before copy was accurate but used several niche or bookkeeping words and a few dense paragraphs, so the estimated grade sat at 4.09.

Edits made:
- Replaced accounting jargon with everyday words where the term was already explained: inventory became stock, utilities became power bills, invoice became bill, reconciles became match, and deadline became due day.
- Split long multi-idea paragraphs into 2-3 short sentences that follow one idea each, keeping every step in order.
- Changed "companies" to "firms" for consistent wording and replaced phrases like "actually" and "honest" that added no fact.
- Kept the six outline headings, the IRS citations, the service handoff link, the template link label, and every labelled illustrative number unchanged. (The repair revision below changes only the template link URL path.)

## Pass 2: audit (tells checked)

Checked the rewrite for staging contrasts (§1), one-line closers (§2), forced triads (§6), dashes (§8), inflated words (§12), bold-label lists (§19), and chatbot residue (§22).
- No "not X but Y" contrasts or repeated closer lines were found after the rewrite.
- No em dashes or en dashes appear in the final copy.
- No inflated words or bold labels remain; the bullet list is a plain task list.
- Paragraphs stay at 2-3 sentences; concrete examples ($50,200 vs $49,800 with a $400 check; $2,400 insurance at about $200 a month) are labelled simple examples, not real firm data.

## Pass 3: final_fix

- Changed "Most firms use the accrual method of accounting." to "Many firms use the accrual method of accounting." because "most" was an unsourced statistic; the claim and the IRS Publication 538 reference stay intact.
- Added two short sentences in the overview to name the supporting terms directly: "Some teams call the whole process financial closing. A good checklist turns it into a clear accounting workflow."
- Re-ran humanizer_gate.metrics: 2,313 words, average 9.40 words per sentence, estimated grade 3.65, 0 sentences over 25 words. All 8 headings and every link target were unchanged during the original Humanizer passes.

## Repair revision: reviewer asset-link finding

- Changed the template link from /templates/month-end-close-checklist.xlsx to /downloads/month-end-close-checklist.xlsx in the manuscript and the reviewed Markdown so the review evidence recognizes the file as a downloadable asset. The new downloadable copy is public/downloads/month-end-close-checklist.xlsx (7,990 bytes, same SHA-256 as the original at public/templates/month-end-close-checklist.xlsx).
- Re-read all 8 sections against the Humanizer passes. Prose, headings, facts, citations, illustrative-number labels, and the service handoff link are unchanged. Only the template URL path changed, from "templates" to "downloads".
- Re-ran humanizer_gate.metrics on the final Markdown: 2,313 words, 246 sentences, average 9.40 words, estimated grade 3.65, 0 sentences over 25 words. Updated final_sha256 to fc17a1e694cbe2d7037025bdef2055eb3cc5f0d9c61d6581d3b8b23cc09abb8d.
