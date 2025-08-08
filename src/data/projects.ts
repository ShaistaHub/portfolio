export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  images: string[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  caseStudyUrl?: string;
  features: string[];
  challenges: string[];
  year: string;
  category: 'web' | 'mobile' | 'fullstack' | 'api';
}

export const projects: Project[] = [
  {
    id: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    description: 'A full-featured e-commerce platform with admin dashboard, payment integration, and real-time analytics.',
    longDescription: 'A comprehensive e-commerce solution built with modern technologies. Features include user authentication, product catalog, shopping cart, payment processing, order management, and a powerful admin dashboard with real-time analytics and inventory management.',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/972995/pexels-photo-972995.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/6214479/pexels-photo-6214479.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS', 'Docker'],
    liveUrl: 'https://ecommerce-demo.example.com',
    githubUrl: 'https://github.com/johndoe/ecommerce-platform',
    caseStudyUrl: 'https://johndoe.dev/case-study/ecommerce',
    features: [
      'User authentication and authorization',
      'Product catalog with search and filtering',
      'Shopping cart and checkout process',
      'Payment processing with Stripe',
      'Order management system',
      'Admin dashboard with analytics',
      'Inventory management',
      'Email notifications',
      'Responsive design',
    ],
    challenges: [
      'Implementing real-time inventory updates',
      'Handling high traffic during sales',
      'Optimizing database queries for large catalogs',
      'Ensuring PCI compliance for payments',
    ],
    year: '2023',
    category: 'fullstack',
  },
  {
    id: 'task-management-app',
    title: 'Task Management App',
    description: 'A collaborative task management application with real-time updates, team collaboration features, and project tracking.',
    longDescription: 'A comprehensive project management tool that helps teams organize, track, and collaborate on tasks efficiently. Built with React and Node.js, featuring real-time updates, drag-and-drop functionality, and advanced project analytics.',
    image: 'https://images.pexels.com/photos/3727464/pexels-photo-3727464.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/3727464/pexels-photo-3727464.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/7688460/pexels-photo-7688460.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Socket.io', 'MongoDB', 'Redis'],
    liveUrl: 'https://taskflow-demo.example.com',
    githubUrl: 'https://github.com/johndoe/task-management',
    features: [
      'Real-time collaboration',
      'Drag-and-drop task management',
      'Project timeline visualization',
      'Team member assignments',
      'File attachments and comments',
      'Progress tracking and reporting',
      'Custom project templates',
      'Mobile responsive design',
    ],
    challenges: [
      'Implementing real-time synchronization',
      'Optimizing performance for large datasets',
      'Creating intuitive drag-and-drop interfaces',
      'Handling offline functionality',
    ],
    year: '2023',
    category: 'web',
  },
  {
    id: 'weather-dashboard',
    title: 'Weather Analytics Dashboard',
    description: 'A comprehensive weather dashboard with data visualization, forecasting, and historical weather analysis.',
    longDescription: 'An advanced weather analytics platform that provides detailed weather information, interactive maps, and predictive analytics. Features beautiful data visualizations and supports multiple locations worldwide.',
    image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1431822/pexels-photo-1431822.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2310713/pexels-photo-2310713.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    technologies: ['Vue.js', 'D3.js', 'Python', 'FastAPI', 'PostgreSQL', 'Redis'],
    liveUrl: 'https://weather-dashboard.example.com',
    githubUrl: 'https://github.com/johndoe/weather-dashboard',
    caseStudyUrl: 'https://johndoe.dev/case-study/weather',
    features: [
      'Interactive weather maps',
      'Historical data analysis',
      'Weather predictions and alerts',
      'Data visualization with charts',
      'Location-based services',
      'API integration with multiple providers',
      'Customizable dashboard widgets',
      'Export functionality for reports',
    ],
    challenges: [
      'Processing large weather datasets',
      'Creating responsive data visualizations',
      'Implementing accurate forecasting algorithms',
      'Optimizing map rendering performance',
    ],
    year: '2022',
    category: 'web',
  },
  {
    id: 'social-media-api',
    title: 'Social Media API',
    description: 'A scalable REST API for social media applications with user management, posts, comments, and real-time features.',
    longDescription: 'A robust and scalable API built with microservices architecture to support social media applications. Includes comprehensive user management, content creation, social interactions, and real-time notifications.',
    image: 'https://images.pexels.com/photos/1591062/pexels-photo-1591062.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1591062/pexels-photo-1591062.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/177598/pexels-photo-177598.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    technologies: ['Node.js', 'Express', 'MongoDB', 'Redis', 'JWT', 'Socket.io'],
    githubUrl: 'https://github.com/johndoe/social-api',
    caseStudyUrl: 'https://johndoe.dev/case-study/social-api',
    features: [
      'User authentication and authorization',
      'CRUD operations for posts and comments',
      'Real-time notifications',
      'Image upload and processing',
      'Rate limiting and security',
      'Comprehensive API documentation',
      'Unit and integration tests',
      'Docker containerization',
    ],
    challenges: [
      'Designing scalable database schema',
      'Implementing efficient caching strategies',
      'Ensuring API security and validation',
      'Managing real-time connections at scale',
    ],
    year: '2022',
    category: 'api',
  },
  {
    id: 'fitness-tracking-app',
    title: 'Fitness Tracking Mobile App',
    description: 'A React Native mobile app for fitness tracking with workout plans, progress monitoring, and social features.',
    longDescription: 'A comprehensive fitness tracking application that helps users monitor their workouts, track progress, and stay motivated. Features personalized workout plans, social sharing, and detailed analytics.',
    image: 'https://images.pexels.com/photos/416717/pexels-photo-416717.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/416717/pexels-photo-416717.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2827392/pexels-photo-2827392.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3076516/pexels-photo-3076516.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    technologies: ['React Native', 'Redux', 'Node.js', 'PostgreSQL', 'AWS S3', 'Push Notifications'],
    liveUrl: 'https://fitness-app-demo.example.com',
    githubUrl: 'https://github.com/johndoe/fitness-app',
    features: [
      'Workout tracking and timer',
      'Progress visualization',
      'Custom workout plans',
      'Social sharing and challenges',
      'Nutrition tracking',
      'Push notifications',
      'Offline functionality',
      'Wearable device integration',
    ],
    challenges: [
      'Optimizing performance on mobile devices',
      'Implementing offline data synchronization',
      'Creating smooth animations and transitions',
      'Integrating with health APIs',
    ],
    year: '2021',
    category: 'mobile',
  },
  {
    id: 'portfolio-website',
    title: 'Developer Portfolio',
    description: 'A modern, responsive portfolio website with dynamic content, blog integration, and contact forms.',
    longDescription: 'A showcase website for developers featuring modern design, smooth animations, and dynamic content management. Built with performance and accessibility in mind.',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/326501/pexels-photo-326501.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'MDX'],
    liveUrl: 'https://johndoe.dev',
    githubUrl: 'https://github.com/johndoe/portfolio',
    features: [
      'Responsive design across all devices',
      'Dark/light theme toggle',
      'Smooth scroll animations',
      'Blog with MDX support',
      'Contact form integration',
      'SEO optimization',
      'Performance optimization',
      'Accessibility compliance',
    ],
    challenges: [
      'Achieving perfect Lighthouse scores',
      'Creating smooth animations without performance loss',
      'Implementing effective SEO strategies',
      'Ensuring cross-browser compatibility',
    ],
    year: '2023',
    category: 'web',
  },
];

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(project => project.id === id);
};

export const getProjectsByCategory = (category: string): Project[] => {
  if (category === 'all') return projects;
  return projects.filter(project => project.category === category);
};