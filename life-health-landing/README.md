# Life & Health Insurance Landing Page

A modern landing page built with Next.js 16, TypeScript, and Tailwind CSS, inspired by FurtherAI's design with custom modifications.

## Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Modern Stack**: Built with Next.js 16, React, TypeScript, and Tailwind CSS
- **Fast Performance**: Optimized with Turbopack for lightning-fast development
- **Light Blue Theme**: Custom color scheme replacing green with light blue
- **Y Combinator Badge**: Prominently displays Y Combinator backing
- **Interactive Sections**:
  - Hero section with CTA linking to calendar booking
  - Application & Medical Record Processing
  - Policy Check & Comparison
  - Eligibility & Plan Compliance
  - Claims Document Intelligence (EOBs)
  - Security & Compliance badges
  - Comprehensive footer

## Getting Started

### Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
```

### Running Production Build Locally

```bash
npm run build
npm start
```

## Deployment to Vercel

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   cd life-health-landing
   vercel
   ```

### Option 2: Deploy via Vercel Dashboard

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Go to [vercel.com](https://vercel.com)
3. Click "Add New Project"
4. Import your repository
5. Vercel will automatically detect Next.js and configure the build settings
6. Click "Deploy"

### Option 3: Deploy via GitHub Integration

1. Push your code to GitHub
2. Connect your GitHub account to Vercel
3. Import the repository
4. Vercel will automatically deploy on every push to main branch

## Project Structure

```
life-health-landing/
├── app/
│   ├── page.tsx          # Main landing page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── public/               # Static assets
├── package.json          # Dependencies
└── tailwind.config.ts    # Tailwind configuration
```

## Customization

### Update Calendar Link

The "Schedule a demo" button links to:
```
https://cal.com/ashok-devireddy/30min
```

To change this, edit the href in `app/page.tsx` (line 22).

### Color Scheme

The light blue color scheme is defined in Tailwind classes:
- Primary blue: `bg-blue-400`, `bg-blue-500`, `text-blue-400`
- Teal gradients: `from-teal-600`, `to-teal-700`, `from-teal-800`, `to-teal-900`

### Content Updates

All content is in `app/page.tsx`. Edit the text, images, or sections as needed.

## Technologies Used

- **Next.js 16**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **React**: UI library
- **Turbopack**: Fast bundler for development

## License

All rights reserved.
