export interface TechBadge {
  name: string;
  category: 'languages' | 'frontend' | 'backend' | 'database' | 'devops' | 'tools';
  badgeUrl: string;
}

export const popularTechBadges: TechBadge[] = [
  // Languages
  {
    name: 'JavaScript',
    category: 'languages',
    badgeUrl: 'https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black',
  },
  {
    name: 'TypeScript',
    category: 'languages',
    badgeUrl: 'https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white',
  },
  {
    name: 'Python',
    category: 'languages',
    badgeUrl: 'https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white',
  },
  {
    name: 'Go',
    category: 'languages',
    badgeUrl: 'https://img.shields.io/badge/Go-00ADD8?style=for-the-badge&logo=go&logoColor=white',
  },
  {
    name: 'Java',
    category: 'languages',
    badgeUrl: 'https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white',
  },
  {
    name: 'C++',
    category: 'languages',
    badgeUrl: 'https://img.shields.io/badge/C%2B%2B-00599C?style=for-the-badge&logo=c%2B%2B&logoColor=white',
  },
  {
    name: 'PHP',
    category: 'languages',
    badgeUrl: 'https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white',
  },

  // Frontend
  {
    name: 'React',
    category: 'frontend',
    badgeUrl: 'https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB',
  },
  {
    name: 'Next.js',
    category: 'frontend',
    badgeUrl: 'https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white',
  },
  {
    name: 'Vue.js',
    category: 'frontend',
    badgeUrl: 'https://img.shields.io/badge/Vue.js-35495E?style=for-the-badge&logo=vuedotjs&logoColor=4FC08D',
  },
  {
    name: 'Tailwind CSS',
    category: 'frontend',
    badgeUrl: 'https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white',
  },
  {
    name: 'HTML5',
    category: 'frontend',
    badgeUrl: 'https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white',
  },
  {
    name: 'CSS3',
    category: 'frontend',
    badgeUrl: 'https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white',
  },

  // Backend
  {
    name: 'Node.js',
    category: 'backend',
    badgeUrl: 'https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white',
  },
  {
    name: 'Express.js',
    category: 'backend',
    badgeUrl: 'https://img.shields.io/badge/Express.js-404D59?style=for-the-badge',
  },
  {
    name: 'Django',
    category: 'backend',
    badgeUrl: 'https://img.shields.io/badge/Django-092E20?style=for-the-badge&logo=django&logoColor=white',
  },
  {
    name: 'FastAPI',
    category: 'backend',
    badgeUrl: 'https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi',
  },
  {
    name: 'Spring Boot',
    category: 'backend',
    badgeUrl: 'https://img.shields.io/badge/Spring_Boot-F2F4F9?style=for-the-badge&logo=spring-boot',
  },

  // Database
  {
    name: 'PostgreSQL',
    category: 'database',
    badgeUrl: 'https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white',
  },
  {
    name: 'MongoDB',
    category: 'database',
    badgeUrl: 'https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white',
  },
  {
    name: 'MySQL',
    category: 'database',
    badgeUrl: 'https://img.shields.io/badge/MySQL-005C84?style=for-the-badge&logo=mysql&logoColor=white',
  },
  {
    name: 'Firebase',
    category: 'database',
    badgeUrl: 'https://img.shields.io/badge/firebase-ffca28?style=for-the-badge&logo=firebase&logoColor=black',
  },
  {
    name: 'Redis',
    category: 'database',
    badgeUrl: 'https://img.shields.io/badge/redis-%23DD0031.svg?style=for-the-badge&logo=redis&logoColor=white',
  },

  // DevOps & Tools
  {
    name: 'Git',
    category: 'devops',
    badgeUrl: 'https://img.shields.io/badge/GIT-E44C30?style=for-the-badge&logo=git&logoColor=white',
  },
  {
    name: 'GitHub',
    category: 'devops',
    badgeUrl: 'https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white',
  },
  {
    name: 'Docker',
    category: 'devops',
    badgeUrl: 'https://img.shields.io/badge/Docker-2CA5E0?style=for-the-badge&logo=docker&logoColor=white',
  },
  {
    name: 'Linux',
    category: 'devops',
    badgeUrl: 'https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black',
  },
  {
    name: 'VS Code',
    category: 'tools',
    badgeUrl: 'https://img.shields.io/badge/VS_Code-0078D4?style=for-the-badge&logo=visual%20studio%20code&logoColor=white',
  },
  {
    name: 'Postman',
    category: 'tools',
    badgeUrl: 'https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white',
  },
  {
    name: 'Figma',
    category: 'tools',
    badgeUrl: 'https://img.shields.io/badge/Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white',
  },
];
