# Contribute to the AI Researcher Field Guide

For a personal experience, [share a field note](../README.md#share-what-you-learned). To change a provider's listing, [suggest a correction](https://github.com/cnidrs/ai-researcher-field-guide/issues/new?title=Listing%20correction%3A%20) with a source. Neither requires editing files.

## Share a field note

[Read earlier notes](https://github.com/cnidrs/ai-researcher-field-guide/issues?q=is%3Aissue%20in%3Atitle%20%22Field%20note%22) or [start a new one](https://github.com/cnidrs/ai-researcher-field-guide/issues/new?template=field-note.yml). An issue and its replies are public. Mention the section you tried, your starting point, what you observed and one next step. A public work sample is optional. Don't identify other people without consent.

If you're following up on someone else's experience, describe what was different in your setup. If you're updating your own, add a dated comment rather than erasing the earlier result. Use the same thread when possible.

### Review a field note

1. **Check consent before editing.** Discussion only, a missing answer or an ambiguous reply means no reuse. Don't quote, summarize or link that note individually in the guide. A comment needs its own author's permission. Never assume that the original author can speak for everyone in a thread.
2. **Separate the claim from the observation.** Ask what the person actually tried and what a reader could repeat. Identify fictional exercises, saved records and live experiments. When the note mentions a program, check the provider separately before changing the catalog. Leave out confidential details and promotional pitches.
3. **Place it where it helps.** For an opted-in note, propose a small edit next to the relevant exercise or decision in the README. Use the preferred alias or, if absent, the GitHub handle. Include the date, a link to the public discussion, one limitation and one way to test the observation. Ask the author to confirm any substantive change in meaning.
4. **Close the loop.** Reply with the merged section link or explain why the note remains a discussion. Invite a follow-up. Leave the thread available for replies. If later attempts disagree, retain the conditions behind each result instead of replacing one account with the other.

Suggested README format for an accepted contribution:

> **Community field note · [public alias] · [month and year]** — In [setting], the contributor tried [action] and observed [result]. This may depend on [condition]. Try [next step]. [Link to the discussion]

Keep four kinds of information distinct: sourced guidance, the maintainer's own experience, community field notes and proposals that haven't been tested. Never present an example as a real submission.

## Correct a listing or suggest one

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

## BlueDot award feed

The [grant table and recent awards](../README.md#bluedot-grants), [CSV](../data/bluedot.csv) and [JSON Feed](../data/bluedot.json) are a reviewed snapshot, separate from the application catalog. They cover the public listings, not every grantee. Never reconstruct missing amounts, dates or names.

1. From the repository root run `node tools/bluedot.mjs` (Node 24, network required). It reads the [index](https://bluedot.org/grants), five public program pages and the same public list as Rapid’s **Show more**. No accounts, applications, biographies or external profile crawling. Review the diff before publication. Check for new programs, omitted or withdrawn listings, stale totals and unexpected names. Source or note mismatches stop the refresh; investigate rather than overriding them.
2. For a follow-up, match the program, displayed name, project and, where disclosed, award month and USD amount. Check an author, project or institution page signed out. In `data/bluedot-notes.json` add a short `purpose` and, for a professional update, `update`, `url` and ISO `checked` date. Distinguish a plan from an outcome. Never infer identities from names alone, collect contact details or infer that funding caused the result. The generator does not re-verify these sources. Review them and the handpicked README stories separately.
3. Regenerate and run `node --test tools/bluedot.test.mjs` and the offline preview below. Confirm new names and topic labels in context. Dates on the listing are independent of the follow-up checks. Subscriber IDs derive from public identifiers (including Rapid project titles); a corrected title may appear as a new item. The files change only on manual refresh and publication.

To correct a public fact, use the listing correction link above with the program, public source and correction. Do not post sensitive evidence. If BlueDot withdraws a name, remove the related note and any README mention before refreshing. Don’t restore it from a previous snapshot.

## Suggest an exercise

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
