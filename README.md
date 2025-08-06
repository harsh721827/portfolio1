# Harshal Patil - Portfolio Website

A modern, responsive portfolio website built with React, Vite, and Tailwind CSS. This portfolio showcases Harshal Patil's projects, skills, experience, and educational background in computer engineering.

## 👨‍💻 About

This portfolio belongs to **Harshal Patil**, a Computer Engineering student from SVKM Institute of Technology with a passion for web development, data analytics, and machine learning. Currently working as a Data Analytics Intern at Rob Waves.

## 🚀 Features

- **Modern Stack**: React 19, Vite, Tailwind CSS
- **Responsive Design**: Mobile-first approach with responsive layouts  
- **Smooth Animations**: Framer Motion for page transitions and micro-interactions
- **Icons**: Lucide React for consistent iconography
- **Routing**: React Router for seamless navigation
- **Performance**: Optimized build with Vite
- **Deployment Ready**: Configured for Netlify deployment
- **Download Resume**: Downloadable resume functionality

## 📁 Project Structure

```
src/
├── components/
│   └── Navbar.jsx          # Navigation component
├── pages/
│   ├── Home.jsx            # Hero section with introduction
│   ├── About.jsx           # Personal information and background
│   ├── Skills.jsx          # Technical skills with progress bars
│   ├── Projects.jsx        # Portfolio projects showcase
│   ├── Resume.jsx          # Professional experience and education
│   └── Contact.jsx         # Contact form and social links
├── App.jsx                 # Main app component with routing
├── App.css                 # Global styles and Tailwind customizations
├── index.css               # Tailwind directives and base styles
└── main.jsx                # React entry point
```

## 💼 Portfolio Sections

- **Home**: Introduction and key skills
- **About**: Educational background, achievements, and interests
- **Skills**: Programming languages, frameworks, tools, and technologies
- **Projects**: Featured projects including IoT/ML weather prediction, attendance management system, and CRM application
- **Resume**: Professional experience at Rob Waves, education timeline, and certifications
- **Contact**: Contact information and social links

## 🛠️ Technologies Used

- **React 19** - Latest React with functional components and hooks
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library for React
- **React Router DOM** - Client-side routing
- **Lucide React** - Beautiful icon library
- **PostCSS** - CSS processing for Tailwind

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn
- Git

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

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## 🎨 Customization

### Tailwind Configuration

The project uses Tailwind CSS v4. Configuration is in `tailwind.config.js`:

```javascript
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      // Add custom colors, fonts, etc.
    },
  },
  plugins: [],
}
```

### Dark Mode

Dark mode is implemented using Tailwind's `dark:` modifier and controlled by adding/removing the `dark` class on the document element.

### Animations

Framer Motion is used for:
- Page transitions
- Component entrance animations
- Hover effects
- Loading animations

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- Mobile: 320px+
- Tablet: 768px+
- Desktop: 1024px+
- Large: 1280px+

## 🚀 Deployment

### Netlify Deployment

1. Build the project:
```bash
npm run build
```

## 🚀 Deployment

### Production Build

1. Build the project:
```bash
npm run build
```

2. The `dist` folder contains the production build

3. Deploy to Netlify:
   - Connect your GitHub repository to Netlify
   - Set build command: `npm run build`
   - Set publish directory: `dist`
   - Deploy!

### Environment Variables

No environment variables are required for basic functionality. Add any API keys or external service configurations as needed.

## 🏆 Projects Featured

1. **Weather Prediction System using IoT and ML** - Real-time weather forecasting with IoT sensors and machine learning
2. **Vidyarthi Portal** - Comprehensive attendance management system for educational institutions
3. **Django CRM App** - Customer relationship management application with MySQL integration

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## � Acknowledgments

- Framer Motion for smooth animations
- Tailwind CSS for utility-first styling
- Lucide React for beautiful icons
- Vite for fast development experience

---

**Harshal Patil** - Computer Engineering Student & Data Analytics Intern  
Built with ❤️ using React and Tailwind CSS
