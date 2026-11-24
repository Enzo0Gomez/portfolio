# Dan Raizen Gomez Portfolio

A responsive personal portfolio website built with React and Vite. It showcases my profile, work experience, education, skills, projects, certificates, gallery, and contact information.

**Live website:** https://enzo0gomez.github.io/portfolio/

## Features

- Personal introduction and about section
- Work experience and education history
- Technical skills and certifications
- Project and gallery showcases
- Light and dark themes
- Downloadable resume and certificate files
- Responsive layout for desktop and mobile devices
- Contact form

## Built With

- React 19
- Vite
- Tailwind CSS
- Font Awesome
- React Icons
- EmailJS
- SweetAlert2
- GitHub Pages

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open the local URL shown in the terminal.

### Production Build

```bash
npm run build
```

The generated production files are placed in the `dist` directory.

### Preview the Build

```bash
npm run preview
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm run deploy` | Build and deploy to GitHub Pages |

## Project Structure

```text
portfolio/
├── public/                 # Public files and internship pages
├── src/
│   ├── assets/             # Images, PDFs, certificates, and resume
│   ├── components/         # Portfolio sections and reusable components
│   ├── App.jsx             # Main application layout and section routing
│   ├── index.css           # Global styles
│   └── main.jsx            # React entry point
├── index.html
├── package.json
└── vite.config.js
```

## Deployment

The project is deployed with GitHub Pages using the `gh-pages` package.

```bash
npm run deploy
```

The deployment workflow is also configured in `.github/workflows/deploy.yml`.

## Author

**Dan Raizen Gomez**

- Portfolio: https://enzo0gomez.github.io/portfolio/
