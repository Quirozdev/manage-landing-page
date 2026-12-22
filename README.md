# Manage Landing Page

A responsive landing page built as a solution to Frontend Mentor's [Manage Landing Page challenge](https://www.frontendmentor.io/challenges/manage-landing-page-SLXqC6P5) using React, TypeScript, and Tailwind CSS.

[Live Demo](https://quirozdev.github.io/manage-landing-page/) · [Source Code](https://github.com/Quirozdev/manage-landing-page)

![Manage Landing Page preview](./docs/screenshots/preview.png)

## Table of Contents

- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Overview](#overview)
  - [Features](#features)
  - [Responsive Design & Accessibility](#responsive-design--accessibility)
- [Demo](#demo)
  - [Desktop](#desktop)
  - [Tablet](#tablet)
  - [Mobile](#mobile)
- [Built With](#built-with)
- [Author](#author)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (20.19+ or 22.12+)
- [pnpm](https://pnpm.io/)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Quirozdev/manage-landing-page.git
   cd manage-landing-page
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Start the development server:

   ```bash
   pnpm dev
   ```

   Open [http://localhost:5173](http://localhost:5173) to view the application.

4. Build for production (optional):

   ```bash
   pnpm build
   ```

5. Preview the production build locally (optional):

   ```bash
   pnpm preview
   ```

6. Run ESLint:

   ```bash
   pnpm lint
   ```

7. Deploy to GitHub Pages (optional):

   ```bash
   pnpm run deploy
   ```

## Overview

Manage is a landing page concept for a project management platform, designed to showcase its features, highlight customer testimonials, and encourage users to get started.

### Features

- Responsive layouts optimized for different screen sizes.
- Hero section introducing the platform and its value proposition.
- Feature sections highlighting the platform's benefits.
- Horizontally scrolling customer testimonials.
- Newsletter sign-up form with input validation and error feedback.
- Call-to-action sections encouraging users to get started.

### Responsive Design & Accessibility

- Mobile-first development workflow.
- Responsive navigation with a native HTML dialog element for the mobile menu.
- Hover states for interactive elements.
- Responsive layouts and typography optimized for desktop, tablet, and mobile devices.

## Demo

### Desktop

![Desktop demo](./docs/demo/desktop.gif)

### Tablet

![Tablet demo](./docs/demo/tablet.gif)

### Mobile

![Mobile demo](./docs/demo/mobile.gif)

## Built With

- [React](https://react.dev/) - UI library.
- [TypeScript](https://www.typescriptlang.org/) - Static type checking.
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework.
- [Vite](https://vite.dev/) - Frontend build tool.
- [pnpm](https://pnpm.io/) - Package manager.

### Development Practices

- Reusable React components organized by page sections.
- Mobile-first responsive development.
- Tailwind CSS v4 for styling.
- Vite path aliases for cleaner imports.
- SEO metadata and Open Graph configuration.

## Author

- GitHub - [@Quirozdev](https://github.com/Quirozdev)
