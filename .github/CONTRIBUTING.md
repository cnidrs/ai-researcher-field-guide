# Correct a listing or suggest one

Help a reader make a decision, even if the decision is to skip a program. No sponsorship, application scraping or affiliate links.

## Evidence required

- Open the provider's current application and FAQ. A roundup or search snippet is a lead, not confirmation. Prefer a stable program page over a temporary form link.
- Record the payee, restrictions, purpose, currency, amount type, availability, deadline with year and time zone if published, writing rules and review date. Distinguish typical amounts from limits. Say “not stated” when necessary.
- If sources conflict, record the conflict and remove any “open” claim until resolved. Don't infer that a hosted form is accepting applications.
- A listing belongs here if it can help someone enter AI work or fund a research step. Include a general program only if its wider remit is clear.

## Change all affected views

1. Edit [data/directory.csv](../data/directory.csv) first. Use one row per program, unique stable `id`, ISO date in `checked_on`, UTF-8, and direct HTTPS sources. Quote cells containing commas. Reject spreadsheet formulas.
2. Update the [guide](../README.md#ai-research-grants-and-support), [agent index](../AGENTS.md#funding-retrieval), total count, cash-program count and near-term deadlines. Link the exact provider URL in the CSV. Call out shared applications, public proposals and pay-on-delivery terms.
3. Keep the `support_usd` field for monetary amounts only, without thousands separators. Spell out durations elsewhere. Use `cash` for grant programs, not salaries, mentoring, credits or uncertain in-kind support.
4. Open the changed links signed out. Test both themes, narrow screens and keyboard navigation. Verify that text alone answers the reader's question.

## Share a field note

For the [career guide](../README.md#choose-a-role), describe your own starting point, a task you tried, what surprised you and one thing the next person could do differently. A dead end is useful too. Link to a public work sample if you have permission. Say what happened **in your case** rather than treating it as a promise about a program. Use the public name or handle you want credited. Don't identify other people without consent.

If suggesting an exercise, include sample inputs, a way to check the result and a low-cost alternative. Mark fictional data as such. Link course recommendations to their providers and note any prerequisites.

## Preview locally

Readers only need the README. For maintenance, run `bun tools/preview.mjs` from the repository root with Bun 1.4.4. No package install or server is required. Render reviewed Markdown only: inline HTML is preserved. Open `.local/preview/README.html` and follow the comparison link. The preview embeds the SVGs, builds the comparison page from the CSV and checks IDs, sources, counts and local links. It approximates GitHub rendering. Check narrow layouts, keyboard navigation and both themes. Keep `.local/` out of Git.

### Update the illustrations

Edit [the career map](../assets/paths.mmd) or [the tool check](../assets/check.mmd), then run `bun tools/render.mjs` and rebuild the preview. The renderer parses Mermaid with `beautiful-mermaid` 1.1.3. The first run needs network access to fetch that dependency. The illustrated layouts expect six `start → action → sample` paths and a separate yes/no fork with one follow-up per outcome. Keep alt text, exercises, sources and generated SVGs together. The night and sunrise scenes are original, standalone SVGs, not generated outputs.

## Maintenance policy

Review dated calls weekly and other listings monthly. After a deadline, remove it from the upcoming list and mark the row **closed** or **awaiting next cohort** unless a new date is confirmed. Keep expired opportunities out of active recommendations. After 60 days without confirmation mark a row **recheck**. This is a manual policy, not a live feed.

Try the guide with a new reader. Can they start without spending money, rule out an unsuitable call and find the provider's actual terms? With a search tool, try “AI research grants without a university affiliation” without the project name. Record the query, date, page and whether it answered the question. Test exact-title lookup separately.

For a correction include the program name, the claim to replace, the provider URL, the date checked and the changed wording. Identify any financial or organizational relationship with the program.

**Never submit** a personal budget, completed application, unpublished research, collaborator's private details, confidential review, screenshot containing an account or correspondence with a funder. Only contribute work you have permission to share.
