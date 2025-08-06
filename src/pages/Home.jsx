import { motion } from 'framer-motion'
import { ChevronDown, Github, Linkedin, Mail, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const Home = () => {
  const scrollToNext = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    })
  }

  return (
    <motion.div 
      className="min-h-screen pt-16"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="min-h-screen flex items-center justify-center relative px-4 py-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.p 
              className="text-xl text-primary-600 dark:text-primary-400 font-semibold mb-4"
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Hello, I'm
            </motion.p>
            
            <motion.h1 
              className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 gradient-text"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              Harshal Patil
            </motion.h1>
            
            <motion.p 
              className="text-2xl sm:text-3xl text-gray-600 dark:text-gray-300 font-semibold mb-6"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              Computer Engineering Student & Data Analytics Enthusiast
            </motion.p>
            
            <motion.p 
              className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-10 max-w-2xl"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              BTech student passionate about full-stack development, machine learning, and data analytics.
              Experienced with Python, React.js, Django, and cloud technologies.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 mb-10"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
            >
              <Link to="/projects" className="btn btn-primary">
                View My Work
                <ArrowRight size={20} />
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Get In Touch
              </Link>
            </motion.div>
            
            <motion.div 
              className="flex justify-center lg:justify-start gap-4"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.8 }}
            >
              <a 
                href="https://github.com/harsh721827" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-12 h-12 bg-gray-100 dark:bg-dark-800 border border-gray-200 dark:border-dark-700 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-primary-600 hover:text-white hover:border-primary-600 transition-all duration-300 hover:-translate-y-1"
                aria-label="GitHub"
              >
                <Github size={24} />
              </a>
              <a 
                href="https://www.linkedin.com/in/harshal-patil-a908591b4/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-12 h-12 bg-gray-100 dark:bg-dark-800 border border-gray-200 dark:border-dark-700 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-primary-600 hover:text-white hover:border-primary-600 transition-all duration-300 hover:-translate-y-1"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a 
                href="mailto:harshalpatil6188@gmail.com" 
                className="w-12 h-12 bg-gray-100 dark:bg-dark-800 border border-gray-200 dark:border-dark-700 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-primary-600 hover:text-white hover:border-primary-600 transition-all duration-300 hover:-translate-y-1"
                aria-label="Email"
              >
                <Mail size={24} />
              </a>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="flex items-center justify-center lg:order-last order-first"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <div className="relative w-80 h-80 lg:w-96 lg:h-96">
              <div className="w-full h-full bg-gradient-to-br from-primary-600 to-accent-500 rounded-full flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-1 bg-gray-50 dark:bg-dark-900 rounded-full z-10"></div>
                <motion.div
                  className="absolute text-6xl z-20 top-1/4 right-1/4"
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  💻
                </motion.div>
                <motion.div
                  className="absolute text-6xl z-20 bottom-1/4 left-1/4"
                  animate={{ y: [10, -10, 10] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                >
                  🚀
                </motion.div>
                <motion.div
                  className="absolute text-6xl z-20 top-1/2 left-1/6"
                  animate={{ y: [-5, 15, -5] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                >
                  ⚡
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
        
        <motion.button 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 p-3 text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-100 dark:hover:bg-dark-800 rounded-full transition-all duration-300"
          onClick={scrollToNext}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronDown size={24} />
        </motion.button>
      </div>
    </motion.div>
  )
}

export default Home
