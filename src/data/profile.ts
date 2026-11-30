import type { Profile, SkillGroup, Education, Credential } from './types';

export const profile: Profile = {
  name: 'Hazimi Muhammad',
  headline: 'Senior Software Engineer · Angular · Flutter · AWS',
  location: 'Klang, Selangor, Malaysia',
  email: 'zimi2504@gmail.com',
  phone: '+60 14-804 1546',
  // The website is public. Keep this false unless you want the number visible to everyone.
  showPhone: false,
  // Links appear on both the website and the resume.
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/hazimi-muhammad-675410162' },
    // { label: 'GitHub', url: 'https://github.com/zimi2504' },
  ],
  summary:
    'Software engineer with 7+ years of experience building enterprise web, desktop and mobile applications for logistics, banking, insurance and government clients. ' +
    'Specialises in Angular and TypeScript architecture, with production work in Flutter and hands-on AWS serverless development. ' +
    'Delivers complex payment, government-service and inventory workflows, writes automated tests for state management and business logic, ' +
    'ships through multi-environment CI/CD pipelines, and mentors developers on planning, code quality and delivery.',
  tagline:
    '7+ years building enterprise web, desktop and mobile applications for logistics, banking, insurance and government.',
  // This badge is public. Your current employer can see it too; set to '' to hide it.
  availability: 'Open to senior engineering roles',
  stats: [
    { value: '7+', label: 'years of experience' },
    { value: '2,320+', label: 'commits on a nationwide POS system' },
    { value: '5', label: 'release environments' },
  ],
};

export const skills: SkillGroup[] = [
  {
    category: 'Front-end',
    items: ['Angular (14–17)', 'AngularJS', 'React', 'TypeScript', 'JavaScript (ES6+)', 'RxJS', 'HTML5', 'CSS3 / SCSS', 'Angular Material', 'Bootstrap', 'Responsive design'],
  },
  {
    category: 'Mobile & desktop',
    items: ['Flutter', 'Dart', 'Riverpod', 'GoRouter', 'Freezed', 'Ionic', 'Electron'],
  },
  {
    category: 'Back-end & cloud',
    items: ['Node.js', 'REST APIs', 'AWS Lambda', 'API Gateway', 'Amazon S3', 'DynamoDB', 'CloudWatch', 'IAM', 'AWS SAM / CloudFormation'],
  },
  {
    category: 'Architecture & state',
    items: ['Nx monorepos', 'Modular and lazy-loaded architecture', 'Feature-first layering', 'NgRx', 'Redux', 'IndexedDB / Dexie', 'Offline-first design'],
  },
  {
    category: 'Testing & quality',
    items: ['Jest', 'Karma / Jasmine', 'Flutter unit testing', 'Coverage thresholds', 'ESLint', 'Prettier', 'QA collaboration'],
  },
  {
    category: 'DevOps & monitoring',
    items: ['Git', 'GitLab CI/CD', 'Docker', 'Kubernetes', 'Helm', 'GitOps (Argo CD)', 'Fastlane', 'AWS CloudWatch RUM', 'Datadog', 'New Relic', 'Firebase Analytics'],
  },
  {
    category: 'Design & tools',
    items: ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator', 'Jira'],
  },
];

export const education: Education[] = [
  {
    degree: 'Bachelor of Computer Science (Software Development) with Honours',
    institution: 'Universiti Sultan Zainal Abidin (UniSZA)',
    period: '2015 – 2019',
  },
];

export const credentials: Credential[] = [
  {
    name: 'AWS Certified Developer – Associate (DVA-C02)',
    issuer: 'Amazon Web Services',
    status: 'In preparation',
    // TODO: add the exam date once booked, then change status and add verifyUrl after you pass.
  },
];

// TODO: confirm these proficiency levels.
export const languages: { name: string; level: string }[] = [
  { name: 'Bahasa Melayu', level: 'Native' },
  { name: 'English', level: 'Professional working proficiency' },
];

export const awards: string[] = [
  'UniMaker State Level, First Place: led creative direction for the winning startup project (Gelombang Digital, 2019).',
];
