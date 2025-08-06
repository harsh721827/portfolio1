import { motion } from 'framer-motion'
import { Award, Calendar, MapPin, Heart } from 'lucide-react'

const About = () => {
  const achievements = [
    {
      icon: <Award size={24} />,
      title: "Current CGPA: 7.76",
      description: "BTech Computer Engineering"
    },
    {
      icon: <Calendar size={24} />,
      title: "3+ Projects",
      description: "Successfully completed"
    },
    {
      icon: <MapPin size={24} />,
      title: "Data Analytics",
      description: "Intern at Rob Waves"
    },
    {
      icon: <Heart size={24} />,
      title: "ML & IoT Enthusiast",
      description: "Love innovative tech"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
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
              About Me
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">Get to know me better</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div 
              className="space-y-6"
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Hello! I'm Harshal, a passionate developer and data enthusiast.
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                I'm a BTech Computer Engineering student at SVKM Institute of Technology with a current CGPA of 7.76. 
                My journey in tech began with a fascination for both software development and data analytics, 
                leading me to explore the intersection of these fields.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                I specialize in Python, React.js, Django, and data analytics tools like Power BI and Tableau. 
                Currently gaining practical experience as a Data Analytics Intern at Rob Waves, where I work on 
                data visualization projects and ETL processes.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                I believe in leveraging technology to solve real-world problems, whether it's building web applications
                or creating machine learning models for weather prediction. Every project teaches me something new 
                and helps me grow as a developer.
              </p>
            </motion.div>

            <motion.div 
              className="flex justify-center lg:justify-end"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="relative">
                <div className="w-80 h-80 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-1">
                  <div className="w-full h-full bg-gray-100 dark:bg-gray-800 rounded-2xl overflow-hidden">
                    <img 
                      src="/harshal-photo.jpg" 
                      alt="Harshal Patil"
                      className="w-full h-full object-cover rounded-2xl"
                    />
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full opacity-20"></div>
                <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full opacity-20"></div>
              </div>
            </motion.div>
          </div>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {achievements.map((achievement, index) => (
              <motion.div 
                key={index}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300"
                variants={itemVariants}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg text-white mb-4">
                  {achievement.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{achievement.title}</h4>
                <p className="text-gray-600 dark:text-gray-300">{achievement.description}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            className="text-center"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8">Personal Interests</h3>
            <div className="flex flex-wrap justify-center gap-3">
              <span className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full text-sm font-medium">Machine Learning</span>
              <span className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-full text-sm font-medium">Data Analytics</span>
              <span className="px-4 py-2 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-full text-sm font-medium">IoT Projects</span>
              <span className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-600 text-white rounded-full text-sm font-medium">Web Development</span>
              <span className="px-4 py-2 bg-gradient-to-r from-pink-500 to-red-600 text-white rounded-full text-sm font-medium">Cloud Computing</span>
              <span className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full text-sm font-medium">Open Source</span>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

export default About
