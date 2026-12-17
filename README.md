# NexGen Proptech — React (Vite)

Home, About, Projects and Contact pages built with **React 18** and plain CSS.
All text is copied word-for-word from the original NexGen pages (see `src/data/content.js`).
The logo is the original NexGen logo; the design colours (red + blue) come from it.

## Run it
```
npm install
npm run dev      # open the link shown in the terminal
npm run build    # production build -> dist/
```

## Folder guide
```
src/
  main.jsx          starts React
  App.jsx           chooses the page + shows Navbar/Footer
  styles.css        all styling (numbered sections)
  data/content.js   ALL text + photo links (edit words/photos here)
  hooks/            useRoute (tiny router), useReveal (scroll fade-in), useTheme (dark mode)
  components/       Navbar, Search, Hero, ToolsAccordion, Process, Faq, Newsletter, Footer, Icon ...
  pages/            Home, About, Projects, Contact
  assets/logo.png   original logo
```

## Latest changes
- Forms send email: Contact form and Newsletter box -> Google Apps Script -> rohiniancha@gmail.com with a branded HTML email (logo, details, no reply button). See **EMAIL_SETUP.md** and `apps-script/Code.gs`; paste the web app URL in `src/config.js`.
- Logo: the original image only, no plate behind it in either theme; the navbar background follows the theme.
- "NEXGEN PROPTECH" sign on the tower photo (Home hero and Projects intro), like a building name. It also covers the cut-off word on the original photo. Move it with `--sign-top` and `--sign-h` (`.sign-host` in styles.css); component: `components/BuildingSign.jsx`.
- Browser tab icon: the complete NexGen logo (`public/favicon.ico`, `favicon-16.png`, `favicon-32.png`, `apple-touch-icon.png`, linked in `index.html`).
- Theme button is a sliding switch (moon in light, sun in dark).
- "Built for investors" and "Newsletter" photos are sticky: the photo stays fixed while the content scrolls over it.
- Home hero has a background photo; footer follows the theme; HD photos load from Unsplash with local backups.

## React ideas used
- Components and props (Photo, Reveal, Navbar)
- useState (hero slide, panels, FAQ, newsletter)
- useEffect (slide timer, hash listener, cleanup)
- useRef (IntersectionObserver in useReveal)
- Custom hooks (useRoute, useReveal)
- Lists and keys with .map()
- Conditional rendering (`route === 'about' ? <About/> : <Home/>`)
- Controlled form (newsletter email validation)

## Photos
HD photos are linked from Unsplash (free Unsplash License); backups are in `src/assets/`.
To use your own: copy it into `src/assets/`, import it in `src/data/content.js` and set it as `src` in `PHOTOS`.

## Features
- **Logo-matched theme**: logo red (#b02028) is the main colour (buttons, checks, timeline nodes, links); logo blue (#1f4e98) is the small second accent. Change both at the top of `styles.css` (`--logo-red`, `--logo-blue`, `--primary`).
- **Buttons**: one pill style everywhere (`btn-primary` red gradient, `btn-dark`, `btn-light`) with an arrow chip and a light-sweep on hover.
- `NoBreak.jsx` keeps hyphenated words (e.g. "Real-Estate") together in headings.
- **Powerful CRE Tools = video-style accordion** (`ToolsAccordion.jsx`): six tall panels; hover / focus / tap one and it opens with its photo, title and sentence, the rest fold into thin strips with rotated titles. On phones it becomes a stacked, vertical accordion. Photo per tool is set with `photo:` in `TOOLS` (data/content.js).
- **Timeline styles with lines** (section 13 in `styles.css`): the 4-step Process is a horizontal timeline (lines draw from node to node on scroll, vertical on phones); the Insights list, "Why Investors Choose Us" (About) and "What to Expect" (Projects) are vertical timelines using the shared `tl-v` class and `tl-dot` nodes.
- Dark / light theme button (remembered in the browser)
- Footer: CONTACT and KEY LINKS with vertical labels; real Facebook / Dribbble / Instagram / LinkedIn icons (Font Awesome Free, CC BY 4.0)
- Every sentence from the original pages is visible (FAQ answers start open)
- Search icon in the header (searches all pages; Esc closes it)
- Contact page: two-colour split layout (dark info panel + light form panel) with form validation
- Font: Plus Jakarta Sans (Google Fonts). All colours are variables at the top of `styles.css`

## If Windows blocks Vite ("Application Control policy has blocked this file")
`package.json` already swaps Rollup and esbuild for WebAssembly versions.
Delete `node_modules` and `package-lock.json`, then run `npm install` again.
