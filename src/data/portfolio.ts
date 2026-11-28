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

type Project = {
  id: string
  initials: string
  title: string
  category: string
  description: string
  features: string[]
  technologies: string[]
  status: string
  repository: string
  demo?: { url: string; label: 'Live demo' | 'Watch demo' }
}

export const projects: Project[] = [
  {
    id: 'classora',
    initials: 'CL',
    title: 'Classora',
    category: 'Full-stack development · EdTech',
    description: 'Full-stack Class 10 learning platform where students browse subject and chapter resources and admins manage notes, PDFs, and video links.',
    features: ['Email OTP verification and JWT authentication', 'Admin-only subject management', 'PDF storage and delivery through Cloudinary'],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Cloudinary'],
    status: 'Full-stack application',
    repository: 'https://github.com/Sarfarazahemad9205/Classora',
  },
  {
    id: 'crowdshield',
    initials: 'CS',
    title: 'CrowdShield AI',
    category: 'Computer vision · Crowd-risk analysis',
    description: 'Crowd-risk analysis prototype that detects and tracks people in uploaded videos, scores movement against a normal baseline, and returns an annotated video and risk assessment.',
    features: ['Person detection with YOLO11n and tracking with ByteTrack', 'Movement analysis in five-second windows', 'Video upload and results through a React dashboard and FastAPI'],
    technologies: ['Python', 'YOLO11n', 'ByteTrack', 'OpenCV', 'FastAPI', 'React'],
    status: 'Video analysis prototype',
    repository: 'https://github.com/Sarfarazahemad9205/CrowdShield-AI',
  },
  {
    id: 'silentbridge',
    initials: 'SB',
    title: 'SilentBridge',
    category: 'Computer vision · Accessibility',
    description: 'Camera-based Indian Sign Language gesture recognition prototype for a defined set of signs.',
    features: ['Hand-landmark feature extraction', 'Gesture classification'],
    technologies: [],
    status: 'Recognition prototype',
    repository: 'https://github.com/Sarfarazahemad9205/Indian-sign-language',
  },
]

export const focusAreas = [
  { number: '01', title: 'Software engineering', text: 'Building full-stack applications, APIs, authentication systems, and database-driven products.' },
  { number: '02', title: 'Artificial intelligence', text: 'Exploring machine learning, computer vision, model inference, and AI-powered applications.' },
  { number: '03', title: 'Problem solving', text: 'Practicing DSA in C++ and improving algorithmic thinking for technical interviews.' },
]
