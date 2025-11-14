# Portfolio Website

A modern, responsive portfolio website built with React, Vite, and Framer Motion. Features a clean design with dark/light mode toggle, smooth animations, and project filtering.

## Features

- 🎨 Modern and clean design
- 🌓 Dark/Light mode toggle
- 📱 Fully responsive (mobile, tablet, desktop)
- ✨ Smooth animations with Framer Motion
- 🚀 Fast performance with Vite
- 🎯 Project filtering by technology
- 📧 Contact form ready for integration
- 🔍 SEO optimized with meta tags
- 🎭 Custom favicon

## Tech Stack

- **Framework**: React 19
- **Build Tool**: Vite 7
- **Styling**: CSS with CSS Variables
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Deployment**: GitHub Pages

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
\`\`\`bash
git clone https://github.com/mikandro/me.git
cd me
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## Customization

### 1. Personal Information

Update the following files with your information:

- **src/components/sections/Hero.jsx**: Your name, title, and tagline
- **src/components/sections/About.jsx**: Your bio and skills
- **src/components/layout/Footer.jsx**: Your social links and name
- **src/components/sections/Contact.jsx**: Your email and social profiles
- **index.html**: Meta tags, title, and description

### 2. Projects

Edit **src/data/projects.json** to add your projects:

\`\`\`json
{
  "id": 1,
  "name": "Project Name",
  "description": "Project description",
  "stack": ["React", "Node.js", "MongoDB"],
  "github": "https://github.com/yourusername/project",
  "demo": "https://demo.example.com",
  "image": "https://your-image-url.com/image.png"
}
\`\`\`

### 3. Skills

Update the skills array in **src/components/sections/About.jsx** with your technologies.

### 4. Color Theme

Customize colors in **src/index.css** by modifying CSS variables:

\`\`\`css
:root {
  --accent-primary: #3b82f6;
  --accent-secondary: #2563eb;
  /* ... other variables */
}
\`\`\`

### 5. Contact Form

To make the contact form functional, integrate with a service like:

- [Formspree](https://formspree.io/)
- [EmailJS](https://www.emailjs.com/)
- Your own backend API

Update the \`handleSubmit\` function in **src/components/sections/Contact.jsx**.

## Deployment

### Manual Deployment

Deploy to GitHub Pages using:

\`\`\`bash
npm run deploy
\`\`\`

### Automatic Deployment

The project includes a GitHub Actions workflow that automatically deploys to GitHub Pages when you push to the main branch or any branch starting with \`claude/\`.

### GitHub Pages Setup

1. Go to your repository settings
2. Navigate to Pages section
3. Set Source to "GitHub Actions"
4. The workflow will automatically build and deploy your site

Your site will be available at: \`https://yourusername.github.io/repository-name/\`

## Scripts

- \`npm run dev\` - Start development server
- \`npm run build\` - Build for production
- \`npm run preview\` - Preview production build
- \`npm run deploy\` - Deploy to GitHub Pages

## Project Structure

\`\`\`
src/
├── components/
│   ├── layout/
│   │   ├── Header.jsx          # Navigation header
│   │   ├── Footer.jsx          # Footer with social links
│   │   └── Layout.jsx          # Main layout wrapper
│   ├── sections/
│   │   ├── Hero.jsx            # Hero/landing section
│   │   ├── About.jsx           # About section with skills
│   │   ├── Projects.jsx        # Projects showcase
│   │   └── Contact.jsx         # Contact form
│   └── ui/
│       ├── ThemeToggle.jsx     # Dark/light mode toggle
│       └── ProjectCard.jsx     # Project card component
├── data/
│   └── projects.json           # Projects data
├── App.jsx                     # Main app component
├── index.css                   # Global styles
└── main.jsx                    # App entry point
\`\`\`

## Customization Tips

1. **Images**: Replace placeholder images in \`projects.json\` with your actual project screenshots
2. **Resume**: Add a resume download link in the Contact section
3. **Blog**: Extend the site with a blog section using MDX
4. **Analytics**: Add Google Analytics or similar tracking
5. **Performance**: Optimize images using tools like TinyPNG or WebP format

## License

MIT License - feel free to use this template for your own portfolio!

## Acknowledgments

- Icons from [React Icons](https://react-icons.github.io/react-icons/)
- Animations with [Framer Motion](https://www.framer.com/motion/)
- Built with [Vite](https://vitejs.dev/) and [React](https://react.dev/)
