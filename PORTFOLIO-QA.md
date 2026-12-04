# Portfolio improvements and verification checklist

This checklist covers Jeric Marx Natividad’s portfolio homepage in `index.html`, with `Style.css`, `Portfolio.css`, `app.js`, and project screenshots in `Img/Portfolio/`. The goal is to help a visitor quickly understand what Jeric builds, what he contributed, and how to explore a project or get in touch.

Docker is optional. Use an existing local preview or serve the repository root with a static HTTP server. For example, if the Windows Python launcher is installed, run `py -m http.server 4173 --bind 127.0.0.1` and open `http://127.0.0.1:4173/`. Use the browser’s responsive mode or a browser test runner available in the environment. The earlier audit covered the source and Impeccable detector. The desktop and mobile walkthrough still needs to be run.

## 1. Homepage and project content

- [ ] At first glance, the hero shows Jeric’s name, the kinds of systems he builds, and a clear **See selected work** action. Make the name available in the HTML and keep the AI-assisted positioning in short supporting copy.
- [ ] Bring a featured project preview near the hero. Use Visit Camsur as the first case study because visitors can follow its public project links. Give each featured project a short account of the problem, Jeric’s contribution, and what shipped or improved. Use project claims and metrics that can be verified.
- [ ] Show one representative screenshot per featured project on the homepage. Offer a clearly labeled path to read the case study and see the rest of the available screenshots. Preserve project roles and distinguish live work, private products, prototypes, and fictional demonstration data, including the eRPT disclosures.
- [ ] Consolidate overlapping AI-assisted and working-process copy. Show Certifications in the navigation only when actual credentials can be listed. Keep the dark green visual identity and prioritize readable headings, captions, and project statuses over repeated section numbers.

## 2. Desktop, tablet, and phone layout

- [ ] Inspect the homepage and project details at 320, 390, 768, 1024, and 1440 CSS pixels wide. Check the layout on both sides of any navigation breakpoint. Confirm there is no horizontal overflow or clipped content, and that the heading, buttons, project status, captions, and contact address remain readable.
- [ ] On a narrow viewport, open the menu and follow **Work** and **Contact**. Check that it closes after selection and that the sticky header leaves each destination heading visible. Repeat by loading a section hash directly.
- [ ] Confirm the desktop header and section tracker leave the main content unobstructed. If the tracker is retained, check its active section and make sure its labels and links are easy to read and use.

## 3. Keyboard and accessibility

- [ ] Use Tab, Shift+Tab, Enter, and Space through the hero, mobile menu, project links, and contact. Check that focus remains visible and proceeds in reading order. With focus inside the open mobile menu, press Escape and confirm focus returns to its toggle.
- [ ] Check the heading outline. Use one page `h1`, section `h2`s for major sections, and `h3`s for projects and other subsections. Where useful, add a **Skip to content** link and confirm it moves keyboard focus to the page content.
- [ ] Check visible and accessible labels, readable contrast, and comfortable touch targets. At 200% zoom, verify that text and actions remain available. Check project image alt text and caption usefulness. Run axe or an equivalent scanner if available, then manually verify focus and navigation.
- [ ] Enable reduced motion and confirm the name and project content appear immediately. Temporarily disable JavaScript and verify that the name, selected work, and contact are still accessible.

## 4. Links and project interactions

- [ ] Follow **See selected work**, the menu section links, the project detail links, and any screenshot links. Check direct URLs, refresh, and browser Back on any new case study pages. Confirm there are no broken internal links or mismatches between a label and its destination.
- [ ] Verify the Visit Camsur booking and public-site links, GitHub, LinkedIn, and the contact `mailto:` target. For private projects, check that **Request project details** leads to the intended contact action. Checking destinations requires no form submission or contact message.
- [ ] Load the homepage and case studies from the static server. Check the browser console and network log for JavaScript errors and failed requests for local assets. Verify image paths match filename casing and run `node --check app.js` if Node is available.

## 5. Screenshot performance

- [ ] Record the current baseline before making edits. The working tree checked during the handoff referenced 15 PNG screenshots totaling 11,009,138 bytes on disk, including two eRPT screenshots added since the earlier audit. That is the source image total. Use the browser’s Network panel for actual transferred bytes.
- [ ] Serve appropriately sized WebP previews with `srcset` and `sizes` where useful. Reserve space with intrinsic dimensions or a CSS aspect ratio. Lazy-load below-the-fold screenshots and keep the main above-the-fold preview eager if it is the primary visual.
- [ ] Compare before and after with cache disabled at the same viewport and network settings. Record homepage image bytes on initial load and after scrolling through selected work. Verify that the browser requests an appropriate thumbnail size and that screenshots with fine UI text remain readable at full size. Record optional Lighthouse results with the test conditions if available.

## Evidence to return

Report the files changed, the browser and widths used, the before/after image measurements, and a **Pass**, **Fail**, or **Blocked** result for each check group. Include desktop and mobile screenshots if the environment supports them. For a blocked browser check, name the limitation and report the source checks completed. Review the final diff against the existing working tree before delivering changes.
