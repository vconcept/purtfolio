# My Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Server-Side Rendering**: Built with Next.js for optimal performance and SEO
- **TypeScript**: Type-safe development with full IntelliSense support
- **Responsive Design**: Mobile-first design using Tailwind CSS
- **Page-based Routing**: Clean URL structure with Next.js App Router
- **Image Optimization**: Next.js Image component for optimized image loading
- **Contact Form**: Interactive contact form with form validation

## Pages

- **Home**: Introduction and overview
- **About**: Personal background and education
- **Projects**: Showcase of work with links to GitHub and live demos
- **Contact**: Contact information and contact form

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd portfolio
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Customization

### Adding Images

Place your images in the `public/` folder:

- `profile.jpg` - Your profile picture (150x150 recommended)
- `about-image.jpg` - Image for the about page
- `project1.jpg`, `project2.jpg`, `project3.jpg` - Project screenshots

### Updating Content

Edit the following files to customize the content:

- `src/app/page.tsx` - Home page content
- `src/app/about/page.tsx` - About page content
- `src/app/projects/page.tsx` - Projects data and content
- `src/app/contact/page.tsx` - Contact information

### Styling

The project uses Tailwind CSS for styling. Customize the design by:

- Modifying Tailwind classes in the components
- Updating the `tailwind.config.ts` file
- Adding custom CSS in `src/app/globals.css`

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy automatically with zero configuration

### Other Platforms

The built application can be deployed to any static hosting service:

- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- DigitalOcean App Platform

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **React** - UI library
- **ESLint** - Code linting

## Project Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   ├── about/
│   │   │   └── page.tsx        # About page
│   │   ├── projects/
│   │   │   └── page.tsx        # Projects page
│   │   └── contact/
│   │       └── page.tsx        # Contact page
│   ├── components/
│   │   └── NavBar.tsx          # Navigation component
│   └── app/
│       └── globals.css         # Global styles
├── public/                     # Static assets
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

## License

This project is open source and available under the [MIT License](LICENSE).
