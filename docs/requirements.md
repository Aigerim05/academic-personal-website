# Requirements baseline

I aim to create a personal academic website for researchers and the academic community. I plan to maintain it and include its URL in my CV. The design should be academic, minimal, modern and warm.

## Functional requirements
FR-01 Six main pages: About, Education, Research, Projects, Communities and Places.
FR-02 Navigate between pages, with a hamburger menu on mobile.
FR-03 About displays a profile photo, 2–3 biography paragraphs, research interests and future plans.
FR-04 About provides email, LinkedIn and GitHub links.
FR-05 Show the latest five news items, newest first (or all available if fewer).
FR-06 Education displays a timeline and selected completed courses.
FR-07 Research displays structured paragraphs.
FR-08 Projects displays a responsive grid of featured posts.
FR-09 Project links open the supplied GitHub repositories or LinkedIn post.
FR-10 Communities displays organizations and descriptions of involvement in a vertical list.
FR-11 Places displays a static illustrated world map with city markers.
FR-12 Selecting a city opens its gallery, including selection through the accessible city list.
FR-13 Gallery supports next/previous and close controls.
FR-14 Gallery displays captions if available.
FR-15 Switch between English, Kazakh and Russian on every main page.
FR-16 Preserve the current page when switching languages.
FR-17 Remember language across sessions when browser storage is available.
FR-18 English is the default for first-time visitors.
FR-19 Provide a footer privacy statement.
FR-20 Provide official links for referenced organizations where verified.

## Non-functional requirements
NFR-01 Responsive desktop, tablet and mobile without horizontal overflow.
NFR-02 Consistent navigation and clear structure.
NFR-03 Keyboard access and visible focus indicators.
NFR-04 Meaningful image alternative text or decorative marking.
NFR-05 Optimized images and minimal dependencies.
NFR-06 Content and translations separate from UI components.
NFR-07 HTTPS and no exposed secrets.
NFR-08 No private identifiers, grades, personal documents or restricted research information.
NFR-09 Chrome and Safari compatibility.
NFR-10 Complete localization, metadata, UTF-8 and correct document language.
NFR-11 Static InfinityFree deployment without Node server or paid services.
NFR-12 Consistent warm, minimal academic design.

## Acceptance criteria
AC-01 About opens and displays the photo and biography.
AC-02 Selecting any of the six navigation links opens its page.
AC-03 Research displays structured research descriptions.
AC-04 Education displays the history and selected courses.
AC-05 Each featured project opens its supplied destination.
AC-06 Communities displays four organizations and involvement.
AC-07 With at least five news entries, About displays the latest five in descending date order.
AC-08 Selecting a city marker or list item opens its corresponding gallery.
AC-09 Next/previous changes the displayed photograph when multiple photos exist; close dismisses the gallery.
AC-10 A supplied caption is displayed.
AC-11 Without saved preference, English is selected.
AC-12 Selecting another language preserves the route and translates page content and metadata.
AC-13 Reopening the site restores a saved language when storage is available.
AC-14 Mobile hamburger exposes all six navigation links.
AC-15 Contact links target the supplied professional destinations.
AC-16 Editing a content entry and rebuilding updates the page without editing the UI component.
AC-17 Footer Privacy opens the privacy statement.
AC-18 Verified organization links open their official destinations.

## Constraints and exclusions
Zero budget, free Bolt tokens, InfinityFree hosting, six pages, three languages, original content, two improvement iterations after the initial prototype. No authentication, backend, database, paid APIs, CMS, CV download, dark mode or decorative animations. No map zoom/pan. Actual testing and iteration records will be added after implementation.

## User stories and acceptance scenarios

| ID | Story | Acceptance criteria (Given / When / Then) |
|---|---|---|
| US-01 | As a researcher, I want to read a short biography to understand the website owner's background. | AC-01: Given the website is available, when I open About, then I see the portrait and biography. |
| US-02 | As a visitor, I want to navigate the website to find relevant information. | AC-02: Given any page, when I select a main link, then the correct page opens. AC-17: Given any page, when I select Privacy, then the statement appears. AC-18: Given a verified organization link, when I select it, then the official destination opens. |
| US-03 | As a researcher, I want to read about research interests and experience to identify academic connections. | AC-03: Given the website, when I open Research, then I see structured research descriptions. |
| US-04 | As a visitor, I want to view educational history to understand academic development. | AC-04: Given the website, when I open Education, then I see the timeline and selected courses. |
| US-05 | As a visitor, I want to explore featured projects and their source links to understand the work. | AC-05: Given Projects, when I choose a project link, then its supplied destination opens. |
| US-06 | As a visitor, I want to learn about community involvement. | AC-06: Given the website, when I open Communities, then I see four organizations and descriptions of involvement. |
| US-07 | As a visitor, I want to read recent news to stay informed. | AC-07: Given at least five news entries, when I open About, then I see the latest five in descending date order. |
| US-08 | As a visitor, I want to choose cities and explore travel photos. | AC-08: Given Places, when I select a marker or list item, then its gallery opens. AC-09: Given multiple photos, when I select Next or Previous, then the displayed photo changes; Close dismisses the gallery. AC-10: Given a caption, when I view its photo, then the caption appears. |
| US-09 | As a multilingual visitor, I want to read the site in my preferred language. | AC-11: Given no saved preference, when I visit, then English is selected. AC-12: Given any page, when I switch language, then the route remains and content and metadata translate. AC-13: Given a saved preference and available storage, when I reopen, then it is restored. |
| US-10 | As a mobile visitor, I want navigation that fits my screen. | AC-14: Given a mobile screen, when I open the hamburger menu, then all six links are available. |
| US-11 | As a researcher, I want contact links to establish communication. | AC-15: Given About, when I select a contact link, then its supplied destination opens. |
| US-12 | As the website owner, I want to update content independently of the UI. | AC-16: Given the source code, when I edit a content entry and rebuild, then it appears without a presentation change. |

## Prioritized backlog

Must have: PB-01 shared layout and six pages; PB-02 responsive navigation; PB-03 three languages; PB-04 separate content; PB-05 About and contacts; PB-06 education; PB-07 research; PB-08 projects and links; PB-09 communities; PB-10 news; PB-11 illustrated map; PB-12 photo galleries; PB-13 privacy; PB-14 accessibility and testing; PB-15 documentation and AI evidence; PB-16 InfinityFree HTTPS deployment.

Should have: PB-17 minor visual refinements. Could have: PB-18 optional decorative details, only if time permits and within scope.

## Iteration plan

I will preserve the first usable implementation (V1). In improvement iteration 1 (V2), I will review the design and functionality and correct observed issues. In improvement iteration 2 (V3), I will test, review and correct verified defects. I will then deploy to InfinityFree and verify the public website. Actual changes and results are pending implementation. Formal teacher approval is not claimed.

## Risks and mitigations

Limited tokens: prepare detailed prompts and make simple edits manually. Hosting incompatibility: static build and hash routing. Translation errors: review all three languages. False generated claims: verify personal information and links. Photo performance: optimize images. Loss of versions: use Git. Privacy and copyright: review assets and metadata. Limited time: prioritize scope and avoid unnecessary features.
