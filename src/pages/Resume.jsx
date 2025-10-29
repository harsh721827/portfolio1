import { motion } from 'framer-motion'
import { Download, MapPin, Calendar, Award, GraduationCap, Briefcase } from 'lucide-react'

const Resume = () => {
  const experiences = [
    {
      title: "Data Analytics Intern",
      company: "Rob Waves",
      location: "Remote",
      period: "Nov 2024 - Feb 2025",
      description: "Worked on comprehensive data analytics projects using Power BI and Tableau. Gained hands-on experience with ETL processes, MySQL database management, and business intelligence tools.",
      achievements: [
        "Created interactive dashboards and reports for data visualization",
        "Worked with MySQL Workbench and ETL processes for data transformation",
        "Used Jira, Pandas, and Python libraries for business insights generation",
        "Developed analytical skills using various data visualization tools"
      ]
    }
  ]

  const education = [
    {
      degree: "BTech in Computer Engineering",
      school: "SVKM Institute of Technology",
      location: "Mumbai, India",
      period: "2020 - 2024",
      gpa: "7.76 CGPA",
      details: [
        "Specialised in software engineering, full-stack development, and data analytics",
        "Completed major projects in IoT-powered weather prediction and attendance automation",
        "Active participant in hackathons and technical workshops"
      ]
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      school: "PMVM Jr College",
      location: "Mumbai, India",
      period: "2018 - 2020",
      gpa: "74%",
      details: [
        "Science stream with Mathematics, Physics, and Chemistry as core subjects",
        "Built a strong analytical base that supports engineering coursework"
      ]
    },
    {
      degree: "Secondary School Certificate (SSC)",
      school: "PMVM School",
      location: "Mumbai, India",
      period: "2016 - 2018",
      gpa: "87.40%",
      details: [
        "Graduated with distinction with focus on mathematics and science",
        "Led school-level science projects and tech initiatives"
      ]
    }
  ]

  const certifications = [
    {
      name: "Certified in Python Programming Language",
      issuer: "Spoken Tutorial",
      date: "2024",
      id: "ST-PY-2024-001"
    },
    {
      name: "Data Analytics with Power BI",
      issuer: "Rob Waves (Internship)",
      date: "2024",
      id: "RW-DA-2024-001"
    },
    {
      name: "MySQL Database Management",
      issuer: "Self-Paced Learning",
      date: "2023",
      id: "MySQL-2023-001"
    },
    {
      name: "React.js Development",
      issuer: "Online Coursework",
      date: "2023",
      id: "REACT-2023-001"
    }
  ]

  const downloadResume = () => {
    const link = document.createElement('a')
    link.href = '/Harshal_Patil_Resume.pdf'
    link.download = 'Harshal_Patil_Resume.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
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

  const itemVariants = {
    hidden: { x: -30, opacity: 0 },
    visible: {
      x: 0,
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
            className="flex flex-col md:flex-row md:items-center md:justify-between text-center md:text-left mb-16"
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Resume
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">My professional journey and achievements</p>
            </div>
            <motion.button 
              className="mt-6 md:mt-0 inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              onClick={downloadResume}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download size={20} />
              Download PDF
            </motion.button>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-12">
              <motion.section 
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <div className="flex items-center gap-3 mb-8">
                  <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg text-white">
                    <Briefcase size={24} />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Work Experience</h3>
                </div>
                
                <div className="relative">
                  <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-600"></div>
                  <div className="space-y-8">
                    {experiences.map((exp, index) => (
                      <motion.div 
                        key={index}
                        className="relative pl-16"
                        variants={itemVariants}
                      >
                        <div className="absolute left-4 w-4 h-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full border-4 border-white dark:border-gray-900"></div>
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                          <div className="mb-4">
                            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{exp.title}</h4>
                            <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-300">
                              <span className="font-medium text-blue-600 dark:text-blue-400">{exp.company}</span>
                              <span className="flex items-center gap-1">
                                <MapPin size={14} />
                                {exp.location}
                              </span>
                              <span className="flex items-center gap-1">
                                <Calendar size={14} />
                                {exp.period}
                              </span>
                            </div>
                          </div>
                          <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">{exp.description}</p>
                          <ul className="space-y-2">
                            {exp.achievements.map((achievement, i) => (
                              <li key={i} className="flex items-start gap-2 text-gray-600 dark:text-gray-300">
                                <span className="text-blue-500 mt-1">•</span>
                                {achievement}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.section>

              <motion.section 
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <div className="flex items-center gap-3 mb-8">
                  <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg text-white">
                    <GraduationCap size={24} />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Education</h3>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  {education.map((edu, index) => (
                    <motion.div 
                      key={index}
                      className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300"
                      variants={itemVariants}
                      whileHover={{ y: -5 }}
                    >
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-3">{edu.degree}</h4>
                      <div className="space-y-2 mb-4">
                        <span className="block font-medium text-blue-600 dark:text-blue-400">{edu.school}</span>
                        <div className="flex flex-wrap gap-3 text-sm text-gray-600 dark:text-gray-300">
                          <span className="flex items-center gap-1">
                            <MapPin size={12} />
                            {edu.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar size={12} />
                            {edu.period}
                          </span>
                          <span className="font-medium">GPA: {edu.gpa}</span>
                        </div>
                      </div>
                      <ul className="space-y-1">
                        {edu.details.map((detail, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                            <span className="text-green-500 mt-0.5">•</span>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            </div>

            <motion.div 
              className="space-y-8"
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-lg text-white">
                    <Award size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Certifications</h3>
                </div>
                
                <div className="space-y-4">
                  {certifications.map((cert, index) => (
                    <motion.div 
                      key={index}
                      className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-b-0 last:pb-0"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                    >
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{cert.name}</h4>
                      <p className="text-blue-600 dark:text-blue-400 text-sm mb-2">{cert.issuer}</p>
                      <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                        <span>{cert.date}</span>
                        <span>ID: {cert.id}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Key Skills</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm rounded-full">React.js</span>
                  <span className="px-3 py-1 bg-gradient-to-r from-green-500 to-blue-600 text-white text-sm rounded-full">Python</span>
                  <span className="px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-600 text-white text-sm rounded-full">Django</span>
                  <span className="px-3 py-1 bg-gradient-to-r from-yellow-500 to-orange-600 text-white text-sm rounded-full">Power BI</span>
                  <span className="px-3 py-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm rounded-full">MySQL</span>
                  <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-cyan-600 text-white text-sm rounded-full">Tailwind CSS</span>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Languages</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 dark:text-gray-300">English</span>
                    <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs rounded">Professional</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 dark:text-gray-300">Marathi</span>
                    <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded">Native</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 dark:text-gray-300">Hindi</span>
                    <span className="px-2 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 text-xs rounded">Fluent</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Resume
