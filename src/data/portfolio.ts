import type {
  AboutContent,
  PortfolioProfile,
  SkillGroup,
} from '../types/portfolio'
import {
  FiCpu,
  FiGlobe,
  FiTool,
} from 'react-icons/fi'
import {
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiReact,
  SiTypescript,
} from 'react-icons/si'
import profilePhoto from '../assets/images/profile-photo.jpg'

export const profile: PortfolioProfile = {
  fullName: 'Surya Prakash Reddy',
  role: 'Full Stack MERN Developer',
  status: 'Student',
  location: 'Pongur, Nellore district, Andhra Pradesh',
  email: 'suryarapuru6@gmail.com',
  githubUrl: 'https://github.com/surya98-jppg',
  linkedinUrl: 'https://www.linkedin.com/in/surya-rapuru-b09a43352',
  profileImageUrl: profilePhoto,
  introduction:
    'I build practical web experiences and am growing my skills in full-stack development, AI integration, and system design.',
}

export const aboutMe: AboutContent = {
  introduction:
    'I’m Surya Prakash Reddy, a full-stack developer focused on building practical web experiences and continuing to grow as a developer.',
  journey:
    'My development journey is shaped by learning through building. I work with core web technologies and the MERN stack, applying them to projects that address real user needs.',
  currentRole: 'Student',
  interests:
    'I’m interested in AI-powered applications and thoughtful ways to integrate AI into useful products.',
  careerGoal:
    'I’m working toward an internship where I can learn from a team, contribute to meaningful products, and deepen my full-stack and system-design skills.',
}

export const skillGroups: SkillGroup[] = [
  {
    name: 'Frontend',
    skills: [
      { name: 'HTML', icon: SiHtml5 },
      { name: 'CSS', icon: SiCss },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'React', icon: SiReact },
    ],
  },
  {
    name: 'Backend',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express.js', icon: SiExpress },
      { name: 'REST APIs', icon: FiGlobe },
    ],
  },
  {
    name: 'Database',
    skills: [{ name: 'MongoDB', icon: SiMongodb }],
  },
  {
    name: 'Other',
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'AI integration', icon: FiCpu },
      { name: 'Problem solving', icon: FiTool },
    ],
  },
]

