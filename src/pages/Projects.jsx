import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Calendar, Tag } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Student Management System",
      description: "A comprehensive web-based student management system built with React.js and Node.js. Features include student registration, course management, grade tracking, and administrative dashboard with real-time updates.",
      image: "🎓",
      technologies: ["React.js", "Node.js", "Express.js", "MySQL", "Bootstrap"],
      category: "Full-Stack",
      date: "2024",
      github: "https://github.com/harshalpatil",
      live: "#",
      featured: true
    },
    {
      id: 2,
      title: "E-Commerce Website",
      description: "A modern e-commerce platform with user authentication, product catalog, shopping cart functionality, and payment integration. Built with responsive design principles for optimal mobile experience.",
      image: "�",
      technologies: ["React.js", "JavaScript", "CSS3", "HTML5", "REST API"],
      category: "Frontend",
      date: "2024",
      github: "https://github.com/harshalpatil",
      live: "#",
      featured: true
    },
    {
      id: 3,
      title: "Portfolio Website",
      description: "A responsive personal portfolio website showcasing projects, skills, and experience. Built with modern React.js, featuring smooth animations, dark mode, and optimized performance.",
      image: "💼",
      technologies: ["React.js", "Framer Motion", "Tailwind CSS", "Vite"],
      category: "Frontend",
      date: "2024",
      github: "https://github.com/harshalpatil",
      live: "https://harshalpatil-portfolio.netlify.app",
      featured: true
    },
    {
      id: 4,
      title: "Data Structures Visualizer",
      description: "An interactive web application for visualizing various data structures and algorithms. Helps students understand complex concepts through visual representations and step-by-step execution.",
      image: "�",
      technologies: ["JavaScript", "HTML5", "CSS3", "Canvas API"],
      category: "Educational",
      date: "2023",
      github: "https://github.com/harshalpatil",
      live: "#",
      featured: false
    },
    {
      id: 5,
      title: "Weather App",
      description: "A clean and intuitive weather application providing current weather conditions and forecasts. Features location-based weather data, interactive maps, and responsive design.",
      image: "🌤️",
      technologies: ["JavaScript", "HTML5", "CSS3", "Weather API"],
      category: "Frontend",
      date: "2023",
      github: "https://github.com/harshalpatil",
      live: "#",
      featured: false
    },
    {
      id: 6,
      title: "Weather Prediction System using IoT and ML",
      description: "Real-time weather prediction system using IoT sensors and machine learning algorithms. Features cloud-based data processing, real-time data collection from environmental sensors, and enhanced forecasting accuracy for remote areas.",
      image: "🌡️",
      technologies: ["Python", "IoT Sensors", "Machine Learning", "Cloud Computing", "Data Analytics"],
      category: "IoT & ML",
      date: "2024",
      github: "https://github.com/harsh721827",
      live: "#",
      featured: true
    },
    {
      id: 7,
      title: "Vidyarthi Portal - Attendance Management System",
      description: "Comprehensive web-based attendance management system for students and faculty. Features real-time attendance monitoring, admin dashboards for tracking attendance trends, and automated report generation.",
      image: "�",
      technologies: ["JavaScript", "MySQL", "Bootstrap", "HTML5", "CSS3"],
      category: "Web Application",
      date: "2024",
      github: "https://github.com/harsh721827",
      live: "#",
      featured: true
    },
    {
      id: 8,
      title: "Django CRM App - MySQL Database Integration",
      description: "Customer Relationship Management web application built with Django framework. Features secure user authentication, role-based access control, and comprehensive CRUD operations for customer data management.",
      image: "🏢",
      technologies: ["Django", "Python", "MySQL", "HTML5", "CSS3", "Authentication"],
      category: "Backend",
      date: "2023",
      github: "https://github.com/harsh721827",
      live: "#",
      featured: true
    }
  ]

  const categories = ["All", "Full-Stack", "Frontend", "Backend", "Mobile", "Web App"]
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [filteredProjects, setFilteredProjects] = useState(projects)

  const filterProjects = (category) => {
    setSelectedCategory(category)
    if (category === "All") {
      setFilteredProjects(projects)
    } else {
      setFilteredProjects(projects.filter(project => project.category === category))
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const projectVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 }
    }
  }

  return (
    <motion.div 
      className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              My Projects
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">Showcasing my latest work and experiments</p>
          </motion.div>

          <motion.div 
            className="flex flex-wrap justify-center gap-3 mb-16"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {categories.map((category) => (
              <button
                key={category}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
                onClick={() => filterProjects(category)}
              >
                {category}
              </button>
            ))}
          </motion.div>

          <motion.div 
            className="mb-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">Featured Projects</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {projects.filter(p => p.featured).slice(0, 2).map((project) => (
                <motion.div 
                  key={project.id}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-xl transition-all duration-300"
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative h-48 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center">
                    <span className="text-6xl">{project.image}</span>
                    <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center opacity-0 hover:opacity-100">
                      <div className="flex gap-3">
                        {project.github && (
                          <a href={project.github} target="_blank" rel="noopener noreferrer" 
                             className="p-2 bg-white text-gray-900 rounded-full hover:bg-gray-100 transition-colors">
                            <Github size={20} />
                          </a>
                        )}
                        {project.live && (
                          <a href={project.live} target="_blank" rel="noopener noreferrer" 
                             className="p-2 bg-white text-gray-900 rounded-full hover:bg-gray-100 transition-colors">
                            <ExternalLink size={20} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-medium rounded-full">
                        {project.category}
                      </span>
                      <span className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                        <Calendar size={14} />
                        {project.date}
                      </span>
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{project.title}</h4>
                    <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <span key={index} className="flex items-center gap-1 px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-md">
                          <Tag size={10} />
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">All Projects</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <motion.div 
                  key={project.id}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-xl transition-all duration-300"
                  variants={projectVariants}
                  whileHover={{ y: -5 }}
                  layout
                >
                  <div className="relative h-32 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center">
                    <span className="text-4xl">{project.image}</span>
                    <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center opacity-0 hover:opacity-100">
                      <div className="flex gap-2">
                        {project.github && (
                          <a href={project.github} target="_blank" rel="noopener noreferrer" 
                             className="p-1.5 bg-white text-gray-900 rounded-full hover:bg-gray-100 transition-colors">
                            <Github size={16} />
                          </a>
                        )}
                        {project.live && (
                          <a href={project.live} target="_blank" rel="noopener noreferrer" 
                             className="p-1.5 bg-white text-gray-900 rounded-full hover:bg-gray-100 transition-colors">
                            <ExternalLink size={16} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2 py-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-medium rounded-full">
                        {project.category}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                        <Calendar size={12} />
                        {project.date}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{project.title}</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-3 leading-relaxed">{project.description.slice(0, 100)}...</p>
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.slice(0, 3).map((tech, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded">
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

export default Projects
