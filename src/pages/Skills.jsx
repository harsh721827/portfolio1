import { motion } from 'framer-motion'
import { 
  Code, 
  Database, 
  Globe, 
  Settings,
  Zap,
  Award
} from 'lucide-react'

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code size={24} />,
      skills: [
        { name: "Python", level: 85 },
        { name: "JavaScript", level: 80 },
        { name: "HTML/CSS", level: 90 },
        { name: "Java", level: 75 },
        { name: "C++", level: 70 },
        { name: "SQL", level: 85 }
      ]
    },
    {
      title: "Frameworks & Libraries",
      icon: <Zap size={24} />,
      skills: [
        { name: "React.js", level: 85 },
        { name: "Django", level: 80 },
        { name: "Bootstrap", level: 85 },
        { name: "Tailwind CSS", level: 80 },
        { name: "Express.js", level: 70 },
        { name: "jQuery", level: 75 }
      ]
    },
    {
      title: "Databases & Tools",
      icon: <Database size={24} />,
      skills: [
        { name: "MySQL", level: 90 },
        { name: "MongoDB", level: 80 },
        { name: "Git/GitHub", level: 85 },
        { name: "VS Code", level: 95 },
        { name: "Postman", level: 80 },
        { name: "Linux", level: 70 }
      ]
    },
    {
      title: "Data Analytics & Visualization",
      icon: <Award size={24} />,
      skills: [
        { name: "Power BI", level: 85 },
        { name: "Tableau", level: 80 },
        { name: "Pandas", level: 75 },
        { name: "ETL Processes", level: 70 },
        { name: "Data Visualization", level: 85 },
        { name: "Business Intelligence", level: 75 }
      ]
    },
    {
      title: "Cloud & DevOps",
      icon: <Globe size={24} />,
      skills: [
        { name: "AWS", level: 70 },
        { name: "Netlify", level: 80 },
        { name: "Vercel", level: 75 },
        { name: "StackBlitz", level: 85 },
        { name: "CI/CD", level: 65 },
        { name: "Docker", level: 60 }
      ]
    },
    {
      title: "Project Management & Others",
      icon: <Settings size={24} />,
      skills: [
        { name: "Jira", level: 75 },
        { name: "Agile Methodology", level: 80 },
        { name: "API Development", level: 75 },
        { name: "Testing & Debugging", level: 80 },
        { name: "Problem Solving", level: 90 },
        { name: "Team Collaboration", level: 85 }
      ]
    }
  ]

  const technologies = [
    { name: "React", icon: "⚛️" },
    { name: "Python", icon: "🐍" },
    { name: "JavaScript", icon: "💛" },
    { name: "MySQL", icon: "🗄️" },
    { name: "Git", icon: "📚" },
    { name: "AWS", icon: "☁️" },
    { name: "Django", icon: "🎸" },
    { name: "Power BI", icon: "📊" },
    { name: "MongoDB", icon: "🍃" },
    { name: "Tableau", icon: "📈" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Technical Skills
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive overview of my technical expertise and proficiency levels across various technologies
          </p>
        </motion.div>

        {/* Skill Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center mb-6">
                <div className="bg-blue-100 p-3 rounded-lg mr-4 text-blue-600">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700 font-medium">
                        {skill.name}
                      </span>
                      <span className="text-blue-600 font-semibold">
                        {skill.level}%
                      </span>
                    </div>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 1, delay: (index * 0.1) + (skillIndex * 0.1) }}
                      className="bg-gray-200 rounded-full h-2"
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1.5, delay: (index * 0.1) + (skillIndex * 0.1) }}
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
                      />
                    </motion.div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Technology Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Technology Stack
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="text-4xl mb-3">{tech.icon}</div>
                <h3 className="font-semibold text-gray-900">{tech.name}</h3>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Key Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Professional Development
          </h2>
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-center p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg"
              >
                <Award className="text-blue-600 mr-3" size={20} />
                <span className="text-gray-700 font-medium">Certified in Python Programming</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex items-center p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg"
              >
                <Award className="text-blue-600 mr-3" size={20} />
                <span className="text-gray-700 font-medium">Data Analytics Internship</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex items-center p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg"
              >
                <Award className="text-blue-600 mr-3" size={20} />
                <span className="text-gray-700 font-medium">Full-Stack Web Development</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex items-center p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg"
              >
                <Award className="text-blue-600 mr-3" size={20} />
                <span className="text-gray-700 font-medium">IoT & Machine Learning Projects</span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Skills
