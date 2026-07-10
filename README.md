# STG Pacs — Automated Packaging Machinery Website

**Client Project** | Professional Web Development

Developed a full-stack responsive website for an international packaging machinery client, replicating and rebranding an existing production site (packway.com). Built with **HTML5, CSS3, and Vanilla JavaScript** — zero frameworks, zero build tools — delivering a lightweight, fast-loading production-ready site.

## Key Highlights

- **6 responsive pages**: Homepage, product catalog with dynamic sidebar filters, about, contact, inquiry/quote system, and industry solutions
- **Interactive features**: Hero slideshow, tabbed content sections, inquiry cart with localStorage persistence, full-text search modal, responsive slide-out navigation
- **Complete CSS design system**: Custom properties for consistent theming (typography, color tokens, spacing)
- **Mobile-first approach**: Pixel-accurate, responsive layout with sticky header, fixed action panel, and expanding accordion components
- **Production-ready**: Deployed with Python-based local dev server for easy handoff

---

## 📁 Project Structure

```
stgpacs/
├── index.html          # Homepage (hero, product solution, app solutions, industry sectors, about, certifications, footer)
├── products.html       # Product catalog with sidebar filter & search
├── about.html          # Company profile, core values, certifications, global stats
├── contact.html        # Contact form + direct contact details
├── inquiry.html        # Machine quote request form + cart summary
├── solutions.html      # Industry case studies (Food, Textile, Chemical, Logistic, Furniture)
├── main.py             # Python development server
├── css/
│   └── style.css       # Complete design system (variables, layout, components, responsive)
├── js/
│   └── main.js         # All interactivity (cart, search, tabs, slideshow, forms)
└── images/
    └── hero-bg.png     # Hero background image (AI-generated packaging factory)
```

---

## 🚀 Running Locally

### Starting the Server
From the **stgpacs** directory, start the server:

```bash
python main.py
```

Then open your browser at: **http://localhost:8000**

> Requires Python 3.6+. No external dependencies to install.

### Stopping the Server
To stop the server and free up port 8000:

- **Gracefully:** Press `Ctrl + C` in the terminal window where the server is running.
- **On macOS / Linux (Force Kill):**
  ```bash
  lsof -ti:8000 | xargs kill -9
  ```
- **On Windows (PowerShell Force Kill):**
  ```powershell
  Stop-Process -Id (Get-NetTCPConnection -LocalPort 8000).OwningProcess -Force
  ```
- **On Windows (Command Prompt Force Kill):**
  ```cmd
  for /f "tokens=5" %a in ('netstat -aon ^| findstr 8000') do taskkill /f /pid %a
  ```

---

## 🎨 Design System

| Token | Value | Usage |
|---|---|---|
| `--navy` | `#1a3a5c` | Headings, nav, footer |
| `--red` | `#c0392b` | Logo, accents, active states, buttons |
| `--blue-link` | `#2a6fa8` | Subtitles, links, footer labels |
| `--bg-light` | `#f4f5f7` | Section alternating backgrounds |
| `--bg-navy` | `#1e4060` | Industry sector section, stats band |
| Font (headings) | Barlow Condensed | Uppercase bold corporate style |
| Font (body) | Barlow | Clean readable body text |

---

## 📄 Pages

| Page | Description |
|---|---|
| `index.html` | Main landing page — full Packway layout clone |
| `products.html` | Machine catalog with sidebar filters (By Product, By Application, By Industry) |
| `about.html` | Company story, core values, certifications, global stats |
| `contact.html` | Contact form + TEL/FAX/EMAIL/ADDRESS details |
| `inquiry.html` | Quote inquiry form — add machines from catalog, submit request |
| `solutions.html` | Industry sector case studies |

---

## ⚙️ Interactive Features

- **Hero slideshow** — 3-slide auto-rotating banner with slide indicators
- **Product Solution tabs** — Click categories 01–04 (Carton Erectors / Sealers / Strapping / Inline)
- **Application Solution tabs** — FORMING / SEALING / STRAPPING / WRAPPING
- **Inquiry cart** — Add machines via "Add to Inquiry" buttons, open drawer from right panel
- **Search modal** — Full-text search across all machine names & descriptions
- **Sliding menu drawer** — Mobile-friendly navigation overlay
- **Sidebar filter accordion** — Expand/collapse product filter groups on catalog page
- **Contact & Inquiry forms** — Submit with success confirmation state
- **Sticky header** — Gains shadow on scroll
- **Right fixed panel** — Menu (red) / Contact (navy) / Inquiry (blue) buttons

---

## 🏗️ Layout Sections (Homepage)

1. **Header** — White, logo, nav, search + globe icons
2. **Right Panel** — Fixed Menu / Contact / Inquiry buttons
3. **Hero** — Full-bleed image, bold headline right-aligned, slide indicators
4. **Product Solution** — Numbered 01–04 category list + content panel
5. **Application Solutions** — Tab bar (FORMING / SEALING / STRAPPING / WRAPPING)
6. **Industry Sector Solutions** — Dark navy section + 5 expanding image panels
7. **About STG Pacs** — Two-column (image + text with red underline)
8. **Certification** — Large watermark text + CE / BSI / UL badges
9. **Footer** — Logo, nav links, TEL/FAX/EMAIL/ADDRESS columns, CTA buttons

---

## 📦 Branding

- **Original site:** [packway.com](https://www.packway.com/) (PWI Packway Inc.)
- **Clone brand:** STG Pacs
- **Tagline:** *Innovative Products / Sustainable Business*
- **Contact:** sales@stgpacs.com · +886 4 23591858
- **Address:** 56, 35th Rd. Taichung Industrial Park, Taichung 407, TAIWAN

---

## 📝 Notes

- All product images use the hero background as a placeholder. Replace `images/hero-bg.png` and add product-specific images to `images/products/` for production use.
- The inquiry cart uses `localStorage` to persist across page navigations.
- No backend — form submissions display a success message in-place. Connect to a backend/email service for production deployment.

---

*Built with ❤️ using HTML, CSS & Vanilla JS — no frameworks, no build step.*
