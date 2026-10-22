export const profile = {
  name: 'Sarfaraz',
  role: 'Computer Science & Engineering Student',
  status: 'Final-year CSE student · JSSSTU Mysuru',
  email: 'sarfarazahemad92057@gmail.com',
  phone: '+91 7795760561',
  github: 'https://github.com/Sarfarazahemad9205/',
  leetcode: 'https://leetcode.com/u/sarfarazahemad7/',
  linkedin: 'https://www.linkedin.com/in/sarfaraj-ahamed-9b682b395?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  resumePath: '',
}

export const technologies = ['C++', 'Python', 'JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Git', 'GitHub', 'NumPy', 'Pandas', 'OpenCV', 'YOLO', 'FastAPI', 'Machine Learning']

export const skillGroups = [
  { title: 'Programming languages', skills: ['C++', 'Python', 'JavaScript'] },
  { title: 'Frontend development', skills: ['React.js', 'Vite', 'Tailwind CSS', 'React Router', 'Bootstrap'] },
  { title: 'Backend development', skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'bcrypt', 'Multer', 'Nodemailer'] },
  { title: 'Databases & storage', skills: ['MongoDB', 'Mongoose', 'Cloudinary', 'Firebase'] },
  { title: 'Machine learning & vision', skills: ['NumPy', 'Pandas', 'Scikit-learn', 'OpenCV', 'Ultralytics YOLO', 'ByteTrack', 'MediaPipe', 'Random Forest', 'TensorFlow.js'] },
  { title: 'AI application development', skills: ['RAG (learning & development)', 'Ollama', 'Gemma & Qwen', 'FastAPI', 'Prompt engineering'] },
  { title: 'Developer tools', skills: ['Git', 'GitHub', 'VS Code', 'Uvicorn', 'FFmpeg'] },
  { title: 'Computer science', skills: ['Data structures & algorithms', 'Object-oriented programming', 'DBMS', 'Operating systems', 'Computer networks'] },
]

export const projects = [
  { id: '01', title: 'SilentBridge', category: 'Machine learning · Computer vision · Accessibility', description: 'An Indian Sign Language recognition project exploring more accessible communication. MediaPipe extracts hand landmarks while a Random Forest classifier recognizes sign patterns through a web interface.', features: ['Hand-landmark feature extraction', 'Machine learning sign classification', 'Web-based recognition interface'], technologies: ['Python', 'MediaPipe', 'Random Forest', 'React.js', 'TensorFlow.js', 'Three.js', 'Bootstrap'], status: 'Project', repository: 'https://github.com/Sarfarazahemad9205/Indian-sign-language' },
  { id: '02', title: 'CrowdShield AI', category: 'AI · Computer vision · Risk analysis', description: 'A crowd-monitoring risk-analysis prototype that detects and tracks people in video, extracts movement features, and estimates crowd-risk levels using a computer-vision pipeline.', features: ['YOLO person detection with ByteTrack', 'Movement, speed and density features', 'Risk-level dashboard workflow'], technologies: ['Python', 'YOLO11n', 'ByteTrack', 'OpenCV', 'Pandas', 'NumPy', 'FastAPI', 'React.js'], status: 'Risk-analysis prototype', repository: 'https://github.com/Sarfarazahemad9205/CrowdShield-AI' },
  { id: '03', title: 'Classora', category: 'Full-stack development · EdTech', description: 'A full-stack e-learning platform that organizes Class 10 learning materials into subjects and chapters, with notes, PDFs and video links.', features: ['Registration and OTP email verification', 'JWT authentication with password hashing', 'Subject, chapter and learning-material management'], technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Cloudinary', 'Nodemailer'], status: 'Project', repository: 'https://github.com/Sarfarazahemad9205/Classora' },
]

export const focusAreas = [
  { number: '01', title: 'Software engineering', text: 'Building full-stack applications, APIs, authentication systems, and database-driven products.' },
  { number: '02', title: 'Artificial intelligence', text: 'Exploring machine learning, computer vision, model inference, and AI-powered applications.' },
  { number: '03', title: 'Problem solving', text: 'Practicing DSA in C++ and improving algorithmic thinking for technical interviews.' },
]
