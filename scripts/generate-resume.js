import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import PDFDocument from 'pdfkit'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const outputPath = path.resolve(__dirname, '../public/Harshal_Patil_Resume.pdf')

const doc = new PDFDocument({ margin: 50 })
const stream = fs.createWriteStream(outputPath)

doc.pipe(stream)

const primaryColor = '#1f2937'
const accentColor = '#2563eb'
const textColor = '#4b5563'

const heading = (text) => {
  doc.moveDown(1)
  doc.fillColor(primaryColor).font('Helvetica-Bold').fontSize(16).text(text)
  doc.moveDown(0.5)
  doc.fillColor(accentColor).rect(doc.x, doc.y, 60, 2).fill()
  doc.moveDown(0.3)
  doc.fillColor(textColor)
}

const bulletList = (items) => {
  const bulletIndent = 15
  items.forEach((item) => {
    doc.circle(doc.x + 2, doc.y + 4, 1.5).fill(primaryColor)
    doc.fillColor(textColor).font('Helvetica').fontSize(11).text(item, doc.x + bulletIndent, doc.y - 6, {
      width: doc.page.width - doc.page.margins.left - doc.page.margins.right - bulletIndent,
      continued: false,
      lineGap: 2
    })
    doc.moveDown(0.3)
  })
  doc.moveDown(0.1)
  doc.fillColor(textColor)
}

const addKeyValueLine = (label, value) => {
  doc.font('Helvetica-Bold').fontSize(11).fillColor(primaryColor).text(label, { continued: true })
  doc.font('Helvetica').fillColor(textColor).text(` ${value}`)
}

doc.fillColor(primaryColor).font('Helvetica-Bold').fontSize(24).text('Harshal Patil')
doc.moveDown(0.3)
doc.font('Helvetica').fontSize(12).fillColor(accentColor).text('Computer Engineering Student & Data Analytics Intern')
doc.moveDown(0.4)
addKeyValueLine('Email:', 'harshalpatil6188@gmail.com')
addKeyValueLine('Phone:', '+91 84594 34185')
addKeyValueLine('GitHub:', 'https://github.com/harsh721827')
addKeyValueLine('LinkedIn:', 'https://www.linkedin.com/in/harshal-patil-a908591b4/')
doc.moveDown(0.5)
doc.fillColor(textColor).text(
  'BTech student passionate about full-stack development, machine learning, and data analytics. Experienced with Python, React.js, Django, and cloud technologies, delivering real-world solutions that blend software engineering and data-driven decision making.',
  {
    lineGap: 3
  }
)

heading('Experience')
doc.font('Helvetica-Bold').fontSize(12).fillColor(primaryColor).text('Data Analytics Intern — Rob Waves | Remote')
doc.font('Helvetica').fontSize(11).fillColor(textColor).text('Nov 2024 - Feb 2025')
doc.moveDown(0.2)
bulletList([
  'Designed interactive dashboards with Power BI and Tableau to highlight business insights.',
  'Executed ETL workflows, leveraging MySQL Workbench and Python for clean analytical datasets.',
  'Collaborated through Jira to monitor progress and deliver detailed analytical documentation.',
  'Automated repetitive data preparation tasks using Pandas and reusable Python scripts.'
])

heading('Projects')
doc.font('Helvetica-Bold').fontSize(12).fillColor(primaryColor).text('Weather Prediction System using IoT and ML')
doc.font('Helvetica').fontSize(11).fillColor(textColor).text('• Built IoT sensor network and machine learning pipeline for real-time weather forecasting.')
doc.text('• Deployed cloud-based processing to increase prediction accuracy for remote regions.')
doc.moveDown(0.2)

doc.font('Helvetica-Bold').fontSize(12).fillColor(primaryColor).text('Vidyarthi Portal — Attendance Management System')
doc.font('Helvetica').fontSize(11).fillColor(textColor).text('• Developed responsive portal with automated attendance tracking and analytics dashboard.')
doc.text('• Utilised JavaScript, MySQL, and Bootstrap to streamline faculty and student workflows.')
doc.moveDown(0.2)

doc.font('Helvetica-Bold').fontSize(12).fillColor(primaryColor).text('Django CRM App — MySQL Integration')
doc.font('Helvetica').fontSize(11).fillColor(textColor).text('• Implemented secure role-based access control, CRUD features, and analytics views.')
doc.text('• Enhanced customer data handling using Django ORM and relational schema design.')

heading('Education')
doc.font('Helvetica-Bold').fontSize(12).fillColor(primaryColor).text('BTech in Computer Engineering — SVKM Institute of Technology, Mumbai')
doc.font('Helvetica').fontSize(11).fillColor(textColor).text('2020 - 2024 | CGPA: 7.76')
bulletList([
  'Specialised in software engineering, full-stack development, and data analytics.',
  'Completed major projects in IoT-powered weather prediction and attendance automation.',
  'Active participant in hackathons and technical workshops.'
])

doc.font('Helvetica-Bold').fontSize(12).fillColor(primaryColor).text('Higher Secondary Certificate — PMVM Jr College, Mumbai')
doc.font('Helvetica').fontSize(11).fillColor(textColor).text('2018 - 2020 | Percentage: 74%')
bulletList([
  'Science stream with Mathematics, Physics, and Chemistry as core subjects.',
  'Built a strong analytical base that supports engineering coursework.'
])

doc.font('Helvetica-Bold').fontSize(12).fillColor(primaryColor).text('Secondary School Certificate — PMVM School, Mumbai')
doc.font('Helvetica').fontSize(11).fillColor(textColor).text('2016 - 2018 | Percentage: 87.40%')
bulletList([
  'Graduated with distinction with focus on mathematics and science.',
  'Led school-level science projects and tech initiatives.'
])

heading('Skills')
bulletList([
  'Programming: Python, JavaScript, Java, C++, HTML/CSS',
  'Frameworks & Tools: React.js, Django, Node.js, Tailwind CSS, Git/GitHub',
  'Data & Cloud: Power BI, Tableau, MySQL, MongoDB, AWS, Netlify',
  'Soft Skills: Problem-solving, team collaboration, Agile methodologies'
])

heading('Certifications')
bulletList([
  'Certified in Python Programming Language — Spoken Tutorial, 2024',
  'Data Analytics with Power BI — Rob Waves Internship, 2024',
  'MySQL Database Management — Self-paced learning, 2023',
  'React.js Development — Online coursework, 2023'
])

doc.moveDown(1)
doc.fillColor(accentColor).font('Helvetica-Oblique').fontSize(10).text('Portfolio: https://harshalpatil-portfolio.netlify.app', { align: 'center' })

doc.end()

stream.on('finish', () => {
  console.log(`Resume generated at ${outputPath}`)
})
