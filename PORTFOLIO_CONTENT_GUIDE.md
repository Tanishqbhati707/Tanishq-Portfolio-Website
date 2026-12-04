# Portfolio Content Management Guide

Welcome! Your portfolio website is designed with **centralised content files** so you can update text, contact details, services, projects, and screenshots in one place—either directly or by giving a simple prompt to Google Antigravity.

> **Note on Hosting & Updates:** This is a static React website. Changes are saved in the source files (`src/content/` and `public/images/projects/`) and go live when you rebuild and redeploy your site.

---

## 1. Where Everything Lives

| What you want to change | File to edit |
| --- | --- |
| Name, Hero copy, About Me, WhatsApp & Email | `src/content/siteConfig.ts` |
| Active Services list & Contact Form dropdown | `src/content/services.ts` |
| Featured Excel Projects, OneDrive URLs & image paths | `src/content/projects.ts` |
| Before & After spreadsheet screenshots | `public/images/projects/` |

---

## 2. How to Update Your Name & About Section

1. Open `src/content/siteConfig.ts`.
2. Edit `ownerName`, `brandLogoText`, or `brandLabel`.
3. Under `about`, update `heading`, `paragraphs`, or `highlights`.
4. Save the file—the About Me section and Footer update automatically.

---

## 3. How to Change Your Contact Information

1. Open `src/content/siteConfig.ts`.
2. Find the top two constants:
   ```ts
   export const WHATSAPP_NUMBER = 'YOUR_WHATSAPP_NUMBER';
   export const CONTACT_EMAIL = 'YOUR_EMAIL_ADDRESS';
   ```
3. Replace `'YOUR_WHATSAPP_NUMBER'` with your international number **without `+` or spaces** (for example, `'919876543210'`).
4. Replace `'YOUR_EMAIL_ADDRESS'` with your real email address (for example, `'tanishq@example.com'`).
5. *(Optional)* **Direct Contact Form Submission:** By default, the contact form opens the visitor's email client (`mailto:`) with their inquiry pre-filled. If you want direct form submissions without opening an email app, create a `.env` file in the project root and add a Formspree or Web3Forms endpoint:
   ```env
   VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/your-form-id
   ```

---

## 4. How to Edit an Existing Service

1. Open `src/content/services.ts`.
2. Find the service object inside the `services` array (e.g., `'Data Entry'`).
3. Update `title`, `description`, or `icon` (any [Material Symbols Outlined](https://fonts.google.com/icons) icon name).
4. Both the **Services** section and the **Contact Form** service dropdown update automatically.

---

## 5. How to Add a New Excel Service

1. Open `src/content/services.ts`.
2. Add a new object to the `services` array—for example, when you are ready to offer Dashboard Creation:
   ```ts
   {
     id: 'dashboard-creation',
     title: 'Dashboard Creation',
     description:
       'Interactive Excel dashboards using Pivot Charts, slicers, and KPI summaries for quick business reporting.',
     icon: 'dashboard',
   },
   ```
3. The website automatically displays the new service card, updates the hero service counter, and adds the option to the Contact Form dropdown.

---

## 6. How to Add a New Project & OneDrive URL

1. Open `src/content/projects.ts`.
2. Add a new project object to the `projects` array with:
   - `id`: unique lowercase slug (e.g. `'sales-dashboard'`)
   - `title`: project name
   - `category`: short category label
   - `overview`: 1–2 sentence card summary
   - `objective`: what the workbook aims to achieve
   - `workPerformed`: array of bullet points describing what you did
   - `excelToolsUsed`: array of Excel features/skills used
   - `beforeImage` / `afterImage`: paths inside `/images/projects/`
   - `beforeAlt` / `afterAlt`: descriptive alt text
   - `excelUrl`: your exact view-only OneDrive share link (keep all query parameters intact)
3. The website automatically renders the new project card, interactive Before/After slider, Project Detail modal, external OneDrive button, and updates the hero project counter.

---

## 7. How to Add Before/After Screenshots

1. Take clean screenshots of the **raw (Before)** and **organised (After)** sheets.
2. Save them in `public/images/projects/` using the exact filenames listed in `src/content/projects.ts`:
   - `blinkit-before.png` & `blinkit-after.png`
   - `zomato-before.png` & `zomato-after.png`
   - `zepto-before.png` & `zepto-after.png`
   - `biometric-before.png` & `biometric-after.png`
3. As soon as a file is placed in `public/images/projects/` with the matching name, the placeholder disappears and your real screenshot appears in both the project card and the detail popup slider.

---

## 8. How to Remove or Replace a Project

1. Open `src/content/projects.ts`.
2. Delete the unwanted project object from the `projects` array (or edit its fields to replace it).
3. Optionally delete its old `.png` files from `public/images/projects/`.

---

## 9. Copy-Paste Antigravity Prompt Template (Add 1 Service + 1 Project)

Whenever you learn a new Excel skill and want to add both a service and a matching project in one go, paste this prompt into Google Antigravity and fill in the brackets:

```text
Update my portfolio website using the existing centralised content files (`src/content/services.ts` and `src/content/projects.ts`). Keep the current design, layout, spacing, and components unchanged.

1. Add a new active service to `src/content/services.ts`:
- ID: [e.g. dashboard-creation]
- Title: [e.g. Dashboard Creation]
- Description: [1-2 sentence neutral description of the service]
- Icon: [Material Symbols icon name, e.g. dashboard]

2. Add a new project to `src/content/projects.ts`:
- ID: [e.g. sales-dashboard]
- Title: [e.g. Retail Sales Dashboard Project]
- Category: [e.g. Interactive Excel Dashboard]
- Overview: [1-2 sentence summary]
- Objective: [What the workbook accomplishes]
- Work Performed:
  - [Bullet 1]
  - [Bullet 2]
  - [Bullet 3]
- Excel Tools Used: [e.g. Microsoft Excel, Pivot Tables, Pivot Charts, Slicers]
- Before Image: /images/projects/[id]-before.png
- After Image: /images/projects/[id]-after.png
- Excel URL: [Paste exact view-only OneDrive URL]

Verify `npm run build` succeeds with zero TypeScript or build errors.
```
