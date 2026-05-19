# Shruti Mahesh Kondabathula Portfolio

Modern futuristic AI-themed personal portfolio built with React, Vite, Tailwind CSS, Framer Motion, EmailJS, React Hot Toast, and Lucide React.

## Features

- AI engineer + full stack developer visual theme
- Automatic profile image detection from the project folder
- Glassmorphism dark UI with purple and cyan accents
- Animated particles, grid background, typing effect, and scroll reveal animations
- Hero, About, Skills, Projects, Experience, Contact, and Footer sections
- Working EmailJS contact form with validation, loading state, and toast notifications
- Real social links for email, LinkedIn, GitHub, and Instagram
- Copy email button and social cards with hover glow effects
- Responsive navbar, mobile menu, loading animation, cursor glow, and back-to-top button
- SEO meta tags and favicon support
- Lazy-loaded page sections for better performance

## Folder Structure

```text
shruti-ai-portfolio/
|-- public/
|   |-- favicon.svg
|   `-- profile-image.jpg
|-- scripts/
|   `-- detect-profile-image.mjs
|-- src/
|   |-- components/
|   |   |-- About.jsx
|   |   |-- BackToTop.jsx
|   |   |-- Background.jsx
|   |   |-- Contact.jsx
|   |   |-- CursorGlow.jsx
|   |   |-- Experience.jsx
|   |   |-- Footer.jsx
|   |   |-- Hero.jsx
|   |   |-- LoadingScreen.jsx
|   |   |-- Navbar.jsx
|   |   |-- Projects.jsx
|   |   |-- Section.jsx
|   |   |-- Skills.jsx
|   |   `-- Typewriter.jsx
|   |-- data/
|   |   `-- portfolio.js
|   |-- generated/
|   |   `-- profileImage.js
|   |-- App.jsx
|   |-- main.jsx
|   `-- styles.css
|-- .env.example
|-- index.html
|-- package.json
|-- postcss.config.js
|-- tailwind.config.js
`-- vite.config.js
```

## Install

```bash
npm install
npm install @emailjs/browser react-hot-toast lucide-react framer-motion
```

## EmailJS Setup

Create a free EmailJS account, then add an email service and template.

1. Copy `.env.example` to `.env`.
2. Fill in your EmailJS values:

```env
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
```

3. In the EmailJS template, include these variables:

```text
from_name
from_email
subject
message
```

Set the recipient in EmailJS to:

```text
shrutikondabathula@gmail.com
```

The form validates empty fields, email format, and a minimum message length before sending.

## Profile Image Detection

The script `scripts/detect-profile-image.mjs` runs before `npm run dev` and `npm run build`. It scans the project folder for image files such as `shruti.jpg`, `profile.png`, `portrait.webp`, and similar names, then copies the best match into `public/profile-image.*`.

## Run Locally

```bash
npm run dev
```

Open the local URL printed by Vite, usually:

```bash
http://localhost:5173
```

## Build

```bash
npm run build
npm run preview
```

## Deploy Free on Netlify

```bash
npm install -g netlify-cli
npm install
npm run build
netlify deploy --prod --dir=dist
```

Netlify settings:

```text
Build command: npm run build
Publish directory: dist
```

Add the EmailJS variables in Netlify under Site configuration > Environment variables.

## Deploy Free on Vercel

```bash
npm install -g vercel
npm install
npm run build
vercel --prod
```

Vercel settings:

```text
Framework preset: Vite
Build command: npm run build
Output directory: dist
```

Add the EmailJS variables in Vercel under Project Settings > Environment Variables.

## Easy Customization

- Update links, project links, and skills in `src/data/portfolio.js`.
- Replace the resume file link in `src/components/Hero.jsx` after adding a real resume PDF to `public/`.
- Update EmailJS template fields if your EmailJS template uses different variable names.
