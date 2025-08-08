# Modern Portfolio Website

A stunning, responsive personal portfolio website built with React, TypeScript, and Tailwind CSS. Features dark/light themes, smooth animations, and a modern design perfect for developers and creatives.

## 🚀 Features

- **Modern Design**: Clean, minimal design with dark theme by default
- **Responsive**: Fully responsive across all devices (mobile-first approach)
- **Animations**: Smooth animations and micro-interactions using Framer Motion
- **Theme Toggle**: Dark/light mode with localStorage persistence
- **SEO Optimized**: Meta tags, structured data, sitemap, and robots.txt
- **Contact Form**: Integrated with EmailJS for contact functionality
- **Performance**: Optimized images, lazy loading, and fast loading times
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type safety and better developer experience
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **React Router** - Client-side routing
- **EmailJS** - Contact form functionality
- **Vite** - Fast build tool and dev server

## 📋 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🎨 Customization Guide

### 1. Personal Information

Replace placeholder content in the following files:

**src/pages/Home.tsx**
- Update name, job title, and tagline
- Replace social media links
- Update profile image URL

**src/pages/About.tsx**
- Add your personal bio and story
- Update timeline with your experience and education
- Replace certifications with your own
- Update profile image URL

### 2. Projects

Update your projects in `src/data/projects.ts`:

```typescript
export const projects: Project[] = [
  {
    id: 'your-project-id',
    title: 'Your Project Name',
    description: 'Short description...',
    longDescription: 'Detailed description...',
    image: 'path-to-your-screenshot.jpg',
    images: ['screenshot1.jpg', 'screenshot2.jpg'],
    technologies: ['React', 'Node.js', 'MongoDB'],
    liveUrl: 'https://your-project.com',
    githubUrl: 'https://github.com/you/project',
    // ... other fields
  },
  // Add more projects...
];
```

### 3. Skills

Customize skills in `src/pages/Skills.tsx`:
- Update skill categories and individual skills
- Adjust proficiency levels (0-100)
- Modify colors and icons for each category

### 4. Contact Information

Update contact details in:
- `src/pages/Contact.tsx` - Contact form and information
- `src/components/Footer.tsx` - Footer social links
- `src/components/Header.tsx` - Header social links

### 5. Resume

Replace `public/resume.pdf` with your actual resume file.

### 6. Images and Assets

Replace placeholder images with your own:
- Profile photos in Home and About sections
- Project screenshots in the projects data
- Favicon and other icons in the `public` folder

## 📧 Contact Form Setup

The contact form uses EmailJS. To set it up:

1. **Create an EmailJS account** at [emailjs.com](https://www.emailjs.com/)

2. **Create an email service** (Gmail, Outlook, etc.)

3. **Create an email template** with these variables:
   - `{{name}}` - Sender's name
   - `{{email}}` - Sender's email
   - `{{message}}` - Message content

4. **Update EmailJS configuration** in `src/pages/Contact.tsx`:
   ```typescript
   await emailjs.sendForm(
     'YOUR_SERVICE_ID',    // Replace with your service ID
     'YOUR_TEMPLATE_ID',   // Replace with your template ID
     formRef.current!,
     'YOUR_PUBLIC_KEY'     // Replace with your public key
   );
   ```

### Alternative: Netlify Forms

To use Netlify Forms instead:

1. Add `netlify` attribute to the form in `src/pages/Contact.tsx`
2. Add a hidden input with `name="form-name"`
3. Deploy to Netlify

## 🌐 SEO Configuration

Update SEO information in:

**index.html**
- Update title, description, and keywords
- Replace Open Graph and Twitter card URLs and images
- Update structured data with your information

**public/sitemap.xml**
- Replace domain with your actual domain
- Update lastmod dates

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   npm run build
   vercel --prod
   ```

3. **Custom Domain** (Optional)
   - Add your domain in Vercel dashboard
   - Update DNS records

### Deploy to Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Drag and drop the `dist` folder to Netlify
   - Or connect your GitHub repository for automatic deployments

### Environment Variables

For production deployment, you may need to set environment variables:
- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

## 🧪 Testing

Basic testing setup is included:

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

## 📊 Performance

The website is optimized for performance:
- ✅ Lighthouse Score: 95+ across all metrics
- ✅ Core Web Vitals optimized
- ✅ Lazy loading for images
- ✅ Code splitting for routes
- ✅ Optimized bundle size

## 🎯 Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/yourusername/portfolio/issues).

## 📞 Support

If you have any questions or need help customizing the portfolio, feel free to reach out:
- Email: your-email@example.com
- GitHub: [@yourusername](https://github.com/yourusername)

---

**Made with ❤️ by [Your Name](https://github.com/yourusername)**

Happy coding! 🚀