# EM Evidence | Functional review

| Ref | Finding | Severity | Confidence | Main location |
| --- | --- | --- | --- | --- |
| F01 | A slow tool stays behind the loading error | Medium | High | `app.js:242–259` |
| F02 | Series filters omit seven newsletter pages | Medium | High | `updates.js:715–719` |
| F03 | Sign-up discards preference changes made while waiting | Medium | High | `subscribe.js:98–128` |
| F04 | Reopening the viewer quickly clears the new tool | Medium | High | `app.js:262–276` |
| F05 | The archive fails offline after a home-page-only visit | Medium | High | `sw.js:3–27,69–74` |
| F06 | Phone users cannot see which reviews were automated in the card text | Medium | High | `app.js:367–374` |
| F07 | Clear Search leaves an empty filtered view unchanged | Low | High | `app.js:657–662` |
| F08 | The footer Podcast link has no visible destination while filtering | Low | High | `styles.css:2421–2423` |
| F09 | The podcast RSS button exceeds its card on narrow screens | Low | Medium | `styles.css:2626–2629` |
| F10 | The archive validator accepts impossible dates | Low | High | `scripts/validate-updates.js:24–33` |

## Scope and checks

Reviewed the static EM Evidence directory and newsletter site at `4c82046` on 26 December 2026. This is a functional review, not a security assessment. Severity reflects the impact on the local user journey, not a judgement about the clinical safety of any linked tool.

- **Existing check:** `node scripts/validate-updates.js` passed for all 74 newsletter entries under Node 22.24.0. There is no test script in `package.json`, and I found no separate test suite. No dependencies were installed.
- **Additional checks:** I compared the archive classification with the linked issue paths, checked filter combinations against the 83 tool records, and exercised the viewer, sign-up and service worker with local stand-ins for browser events, time, storage responses and the network. I measured the RSS label with the bundled Inter font. These checks did not use a live browser or contact production services.
- **Confidence:** High means the code path is unambiguous or the behaviour was reproduced locally. Medium means the measurements support the finding but the displayed result still needs device confirmation.

## Findings

### F01. A slow tool stays behind the loading error

**Severity: Medium. Confidence: High.** `app.js:229–259,582–587`; `styles.css:1959–1967`; `index.html:409–416`.

At a viewport width of at least 768 CSS pixels, open a tool that uses the viewer and delay its successful load until 5.5 seconds. At five seconds the timeout displays a full-size, opaque error panel. The load handler only acts if the panel is already hidden. With a simulated late load, the panel still had `display: flex` at six seconds. The user has to leave the viewer even though the tool has loaded.

**Suggested fix:** Make the timeout a non-blocking notice, or dismiss the overlay when the current frame loads. Keep the separate new-tab option available because a load event alone cannot confirm that an external tool is usable.

### F02. Series filters omit seven newsletter pages

**Severity: Medium. Confidence: High.** `updates.js:568–575,605–622,633–648,715–719`; `newsletters/archive.js:18–24,47–52,72–94`.

Select EM Evidence Rundown and look for issue 10, dated 30 April 2026. It is missing because that entry also contains Anaesthetics & ICU and PHEM issues. The classifier combines all the titles and assigns the whole entry to PHEM. The archive counts and filters entries rather than their individual publications.

Comparing each linked HTML page's series directory with the classifier result found seven mismatches across five dates. The EM filter misses 14 and 15 March and 3 and 30 April. The Anaesthetics & ICU filter misses 2, 3 and 30 April. These pages still exist and appear under All series.

**Suggested fix:** Classify each publication separately before counting and filtering, as the issue generator already does for mixed entries in `scripts/build-issue-pages.py:65–69,98–99`. Use an explicit series field or the known page directory where possible. Add a regression check for the three publications on 30 April.

### F03. Sign-up discards preference changes made while waiting

**Severity: Medium. Confidence: High.** `index.html:282–309`; `subscribe.js:82–84,98–128,137–142`.

Select weekly updates, submit, then tick Website Updates before the response arrives. Only the submit button is disabled. The request already contains the first selection, but success resets the entire form and shows a general confirmation. A delayed mock response reproduced one list in the request, the second box cleared and the success banner visible. The second choice was never sent.

**Suggested fix:** After reading the values, disable the address field and preference fieldset as well as the button. Restore them on completion, retaining the original values on failure. Alternatively, preserve subsequent edits and confirm only the choices actually submitted.

### F04. Reopening the viewer quickly clears the new tool

**Severity: Medium. Confidence: High.** `app.js:229–252,262–276`; `styles.css:1223–1240`.

Close tool A and open tool B 100 ms later. Closing hides the viewer immediately but schedules an unconditional frame reset after 300 ms. Opening B cancels the five-second timeout, not A's pending reset. In the timer check, B's frame source was empty 350 ms after A closed, although the viewer had reopened for B.

**Suggested fix:** Clear the old frame synchronously when closing, or retain and cancel the cleanup timer on reopening. Tie delayed callbacks to the relevant opening so they cannot update a subsequent tool.

### F05. The archive fails offline after a home-page-only visit

**Severity: Medium. Confidence: High.** `index.html:70,208,219`; `app.js:759–764`; `sw.js:3–27,50–54,69–74`; `newsletters/index.html:66–75,86–88`.

Start with empty site storage, visit only the home page, wait for the service worker to activate, then go offline and choose Newsletters. The worker stores the home page and newsletter data, but neither `/newsletters/` nor its renderer `/newsletters/archive.js`. When the network fails, a cache miss produces no response or explanatory page. A simulated offline fetch returned the cached home page but neither archive resource. This is distinct from external PDFs or audio needing a connection.

**Suggested fix:** Pre-cache both archive resources, update the cache version and provide an offline fallback for uncached navigations. Tell readers which full issues require a connection rather than implying that every PDF or issue page is stored.

### F06. Phone users cannot see which reviews were automated in the card text

**Severity: Medium. Confidence: High.** `tools.js:117–124`; `app.js:367–374,406–412,582–603`; `styles.css:904–917`; `TOOL_REVIEWS.md:28`.

Search for the RSI Management Tool. Its visible label says “Reviewed Dec 2026”, but the fact that this was an automated check appears only in the span's `title` attribute. There is no focusable disclosure, and tapping the text on a phone launches the tool. Eight records explicitly identify an automated check. The compact Highlighted Apps cards hide the review line altogether.

**Suggested fix:** Put “Automated check: Dec 2026” in the visible text when the record says so, including in the compact layout. Distinguish it from a documented clinician review and do not infer clinician sign-off where no reviewer is recorded.

### F07. Clear Search leaves an empty filtered view unchanged

**Severity: Low. Confidence: High.** `index.html:157–170,192–202`; `app.js:202–225,544–564,621–637,657–662`.

Leave the search box empty, choose Journal Club and select Documentation. Nine tools have this tag, but none is in Journal Club. The empty state offers Clear Search, which clears only the already-empty text field. The same two filters still exclude every tool.

**Suggested fix:** Offer “Clear all filters” in the empty state. Reset the text, topic, category, selected controls and pressed states together before rendering. Keep a text-only action only when there is text to remove.

### F08. The footer Podcast link has no visible destination while filtering

**Severity: Low. Confidence: High.** `index.html:137–148,338`; `app.js:441–443,479–484,559`; `styles.css:2421–2423`.

Choose a category or type a search term, then follow Podcast in the footer. The link targets `#podcast`, but the filtered view applies `display: none` to both newsletter strips, including that target. Following the fragment does not restore the hidden section.

**Suggested fix:** Hide only the latest-issue strip, or reveal the podcast strip when it is the fragment target. Preserve the user's search and filters.

### F09. The podcast RSS button exceeds its card on narrow screens

**Severity: Low. Confidence: Medium.** `index.html:137–146`; `styles.css:54–58,507–516,2356–2368,2405–2408,2589–2592,2626–2629`.

At 320 CSS pixels with a 16 px root size, the outer gutters leave 272 px for the card. Its padding and borders leave 235 px inside. The bundled Inter font at 14 px and weight 500 measures about 234 px for “Apple Podcasts & other apps (RSS)”. With button padding and borders that is about 267 px. The phone rule prevents both shrinking and wrapping, so the button extends beyond the card's right edge. This is a font and box-model calculation, not a claim that the entire page scrolls sideways.

**Suggested fix:** Scope the non-wrapping rule to the horizontally scrolling filter rows. Allow newsletter actions to wrap within their available width and check at 320 px and with enlarged text.

### F10. The archive validator accepts impossible dates

**Severity: Low. Confidence: High.** `scripts/validate-updates.js:23–33,63–67`; `app.js:667–673,688–698`; `updates.js:690–696`.

The validator's date parser returned 3 March 2026 for “31 Feb 2026”. It passes the components to `Date.UTC`, which normalises overflow, and only checks for a null result before checking order. An impossible date can therefore pass if its normalised value fits the sequence. The archive displays the supplied date while the latest-issue selector uses the normalised date. This was a synthetic parser check, not an invalid date found in the current archive.

**Suggested fix:** Compare the resulting UTC year, month and day with the input components and reject any mismatch. Test invalid days, month 13 and leap days in both supported formats.

## Areas not checked

- Security vulnerabilities, access-control enforcement, Firebase, Firestore or Realtime Database rules, XSS, injection, privacy leaks and handling of secrets. This review provides no security assurance.
- Sign-in, payments, patient records and data persistence inside the separately hosted tools. The checkout contains the directory, not those applications' implementations.
- Live links, production hosting, real mailing-list delivery, Google Drive, Spotify, analytics and external frame behaviour. I did not run `scripts/check-links.js` because it makes live requests.
- Physical Android devices, browser rendering, screen readers, real service worker installation, cache eviction and operating-system behaviour. The timing, offline and form checks used local simulations.
- Full feed generation, publication workflows, guideline monitoring, clinical accuracy and independent verification of review sign-off.
