// Production origin, used for canonical and alternate URLs.
export const SITE_URL = 'https://treis.cc';

export const navLinks = [
  { name: 'Work', link: '#work' },
  { name: 'Experience', link: '#experience' },
  { name: 'Skills', link: '#skills' }
];

export const words = [
  { text: 'Ideas', imgPath: '/images/ideas.svg' },
  { text: 'Concepts', imgPath: '/images/concepts.svg' },
  { text: 'Designs', imgPath: '/images/designs.svg' },
  { text: 'Code', imgPath: '/images/code.svg' },
  { text: 'Ideas', imgPath: '/images/ideas.svg' },
  { text: 'Concepts', imgPath: '/images/concepts.svg' },
  { text: 'Designs', imgPath: '/images/designs.svg' },
  { text: 'Code', imgPath: '/images/code.svg' }
];

export const abilities = [
  { icon: 'wifi-off', title: 'Offline-first', desc: 'Apps that work without a connection and back up to Google Drive.' },
  { icon: 'monitor-smartphone', title: 'Cross-platform', desc: 'Android, Windows, Linux and the web from one product.' },
  { icon: 'layers', title: 'End-to-end', desc: 'Frontend, API, database and deployment, all owned by me.' }
];

// Deployment stack shown on project cards that are actually live on this
// infrastructure (Chiro, Contacts). Do not add cards here without a verified
// live deployment.
export const deploymentStack = [
  { name: 'Cloudflare', icon: 'siCloudflare', color: '#F38020' },
  { name: 'Vercel', icon: 'siVercel', color: '#FFFFFF' },
  { name: 'Supabase', icon: 'siSupabase', color: '#3FCF8E' }
];

// Real partner & learning timeline (no formal jobs — see odd/tasks/portfolio-real-content.md).
// icon/color follow the same brandIcons lookup as skillChips/deploymentStack.
// Intrinsic size of each project screenshot. Passed as width/height so the browser
// reserves the space before the lazy image loads (no layout shift, anchors land right).
export const projectImageSizes: Record<string, [number, number]> = {
  '/images/projects/chiro.webp': [1280, 800],
  '/images/projects/contacts.webp': [1280, 800],
  '/images/projects/planner.webp': [1280, 800],
  '/images/projects/cleanclassroom.webp': [1280, 800],
  '/images/projects/frontend-mentor.webp': [1200, 750],
  '/images/projects/informaticpark.webp': [1200, 750],
  '/images/projects/tims.webp': [1200, 750],
  '/images/projects/tramites.webp': [1280, 800]
};

export const expCards = [
  {
    imgPaths: ['/images/projects/contacts.webp'],
    icon: 'siReact',
    color: '#61DAFB',
    title: 'Contacts — offline-first contacts app',
    date: 'Early 2024',
    responsibilities: [
      'Built a cross-platform contacts manager with React Native (Android) and Electron (Windows and Linux) on a local SQLite database.',
      'Backed up the .db file to Google Drive (app-created files only, drive.file scope) and restored it on another device after Google Sign-In through Firebase.',
      'Features: VCF/vCard import, birthday calendar and notifications, advanced search filters, English/Spanish i18n.'
    ]
  },
  {
    imgPaths: [],
    stackIcons: [
      { name: 'PHP', icon: 'siPhp', color: '#777BB4' },
      { name: 'MySQL', icon: 'siMysql', color: '#4479A1' },
      { name: 'MongoDB', icon: 'siMongodb', color: '#47A248' },
      { name: 'Docker', icon: 'siDocker', color: '#2496ED' },
      { name: 'Google Cloud', icon: 'siGooglecloud', color: '#4285F4' }
    ],
    icon: 'siGooglecloud',
    color: '#4285F4',
    title: 'server-cats — PHP site on Google Cloud Dataproc',
    date: 'February 2024',
    responsibilities: [
      'Small PHP web app with login, home and logout pages served by Apache, backed by a MySQL users table.',
      'Docker Compose stack with PHP 7.4 and Apache, MySQL 5.7 and MongoDB 4.2, plus install scripts for Docker and the containers.',
      'Deployed on a Google Cloud Dataproc cluster created with gcloud, with a Cloud Storage bucket and the full setup documented step by step in the README.'
    ]
  },
  {
    imgPaths: [],
    stackIcons: [
      { name: 'nginx', icon: 'siNginx', color: '#009639' },
      { name: "Let's Encrypt", icon: 'siLetsencrypt', color: '#FFFFFF' },
      { name: 'Docker', icon: 'siDocker', color: '#2496ED' },
      { name: 'Google Cloud', icon: 'siGooglecloud', color: '#4285F4' }
    ],
    icon: 'siNginx',
    color: '#009639',
    title: 'rtmp-gcloud — live streaming server',
    date: 'February 2024',
    responsibilities: [
      'Docker Compose stack for live streaming: an nginx-rtmp server behind nginx-proxy, with automatic Let\'s Encrypt certificates.',
      'First attempt at running it on Google Cloud, with a script to install Docker and the configuration for the proxy and the RTMP server.'
    ]
  },
  {
    imgPaths: ['/images/projects/chiro.webp'],
    icon: 'siReact',
    color: '#61DAFB',
    title: 'Chiro — offline-first personal finance app',
    date: 'Late 2024',
    responsibilities: [
      'Reused the same offline-first architecture (Expo / React Native + Electron + expo-sqlite, Google Drive backup, Firebase Google Sign-In) for expenses, budgets and loans.',
      'The Android app is in closed testing on Google Play.'
    ]
  },
  {
    imgPaths: ['/images/projects/frontend-mentor.webp'],
    url: 'https://frontendmentor-sandy.vercel.app',
    icon: 'siNextdotjs',
    color: '#FFFFFF',
    title: 'Frontend Mentor challenges',
    date: 'July 2025',
    responsibilities: [
      'Solved 9 Frontend Mentor challenges across newbie, junior and intermediate levels, from a QR code component to a todo app.',
      'Built with Next.js 15, React 19, TypeScript and Tailwind CSS 4, following each design closely and responsive down to mobile.'
    ]
  },
  {
    imgPaths: ['/images/projects/tims.webp'],
    url: 'https://timacas.vercel.app',
    icon: 'siNextdotjs',
    color: '#FFFFFF',
    title: 'tims — ESPOCH IT program website',
    date: 'August 2025',
    responsibilities: [
      'Official website for the Information Technology Engineering program at the ESPOCH Morona Santiago campus, with schedule, club, student council and faculty sections in Spanish and English.',
      'Built with Next.js 15, TypeScript, PostgreSQL with Prisma, NextAuth v5, next-intl and Cloudinary image uploads.',
      'Admin panel for news, events, faculty and users, in development.'
    ]
  },
  {
    imgPaths: ['/images/projects/informaticpark.webp'],
    url: 'https://informaticpark.systempwa.workers.dev/login',
    icon: 'siNestjs',
    color: '#E0234E',
    title: 'Parque Informático — IT asset management',
    date: 'March 2026',
    responsibilities: [
      'IT asset management system for GPMS in Morona Santiago: assets, custodians, locations and users, with a full transfer history and public lookup pages.',
      'Built with a NestJS 11 API (Prisma, JWT auth, Swagger), a Next.js 16 frontend with Leaflet location picking, and PostgreSQL.',
      'Frontend on Cloudflare Workers via OpenNext, API on Vercel and database on Supabase.'
    ]
  },
  {
    imgPaths: [],
    stackIcons: [
      { name: 'Python', icon: 'siPython', color: '#3776AB' },
      { name: 'FastAPI', icon: 'siFastapi', color: '#009688' },
      { name: 'Next.js', icon: 'siNextdotjs', color: '#FFFFFF' },
      { name: 'PostgreSQL', icon: 'siPostgresql', color: '#4169E1' },
      { name: 'Docker', icon: 'siDocker', color: '#2496ED' }
    ],
    icon: 'siDocker',
    color: '#2496ED',
    title: 'grapi — Instagram follower analyzer',
    date: 'June 2026',
    responsibilities: [
      'Analyzes Instagram followers and following and downloads galleries and stories, built on the instagrapi library.',
      'FastAPI backend with PostgreSQL (Alembic migrations) caching profiles and run history, plus a Next.js 15 frontend migrated from an earlier Vue single-page app served by nginx.',
      'Runs the whole stack with a single docker compose command, with live sync for development.'
    ]
  },
  {
    imgPaths: [],
    stackIcons: [
      { name: 'PHP (iTop)', icon: 'siPhp', color: '#777BB4' },
      { name: 'MariaDB', icon: 'siMariadb', color: '#FFFFFF' },
      { name: 'Docker', icon: 'siDocker', color: '#2496ED' }
    ],
    icon: 'siDocker',
    color: '#2496ED',
    title: 'service-desk — iTop IT service management',
    date: 'June 2026',
    responsibilities: [
      'IT service management portal based on iTop 3.2.1, deployed with Docker Compose: an Apache and PHP container and a MariaDB 10.6 database, both on persistent volumes.',
      'Configured the ITIL modules (incidents, service requests, changes, problems and CMDB), a service catalog and role-based users for service desk agents, support agents, a problem manager, a change supervisor and portal users.',
      'Documented the ticket flow from portal request to resolution, problem and change management, and troubleshooting for common iTop errors.'
    ]
  },
  {
    imgPaths: [],
    stackIcons: [
      { name: 'C++', icon: 'siCplusplus', color: '#659AD2' },
      { name: 'ESP32', icon: 'siEspressif', color: '#E7352C' },
      { name: 'MQTT', icon: 'siMqtt', color: '#FFFFFF' },
      { name: 'Home Assistant', icon: 'siHomeassistant', color: '#18BCF2' },
      { name: 'Docker', icon: 'siDocker', color: '#2496ED' }
    ],
    icon: 'siHomeassistant',
    color: '#18BCF2',
    title: 'Smart safe — ESP32 and Home Assistant',
    date: 'June 2026',
    responsibilities: [
      'Keypad-controlled safe built on an ESP32 with a 4x4 matrix keypad, a DHT11 temperature and humidity sensor, an I2C LCD, an LED and a buzzer; three wrong PINs trigger an alarm.',
      'C++ firmware publishes the lock state, temperature, humidity and alarms over MQTT to Mosquitto, and accepts LOCK and UNLOCK commands.',
      'Mosquitto and Home Assistant run in Docker; the sensors register themselves through MQTT Discovery and automations announce events through an Alexa Echo Dot.'
    ]
  },
  {
    imgPaths: ['/images/projects/chiro.webp', '/images/projects/contacts.webp'],
    icon: 'siGo',
    color: '#00ADD8',
    title: 'Scaling to the web: Go, SvelteKit and PostgreSQL',
    date: 'July 2026',
    responsibilities: [
      'Rebuilt Chiro and Contacts as web apps with a SvelteKit frontend, a Go API and PostgreSQL.',
      'Deployed the frontend on Cloudflare, the API on Vercel and the database on Supabase.',
      'All partners remain active and maintained.'
    ]
  },
  {
    imgPaths: ['/images/projects/planner.webp'],
    url: 'https://planner-etr.pages.dev',
    icon: 'siGo',
    color: '#00ADD8',
    title: 'Planner — task planner with visual countdown timers',
    date: 'September 2026',
    responsibilities: [
      'Task planner with visual countdown timers, class schedules and day planning.',
      'Built with a Go API (Chi router, pgx), a SvelteKit 5 frontend and PostgreSQL.'
    ]
  },
  {
    imgPaths: ['/images/projects/cleanclassroom.webp'],
    url: 'https://clean-classroom-reporter.pages.dev',
    icon: 'siSvelte',
    color: '#FF3E00',
    title: 'Clean Classroom Reporter — classroom cleaning reports',
    date: 'October 2026',
    responsibilities: [
      'Micro app where class presidents report whether a classroom is clean or dirty by scanning the QR code on its door, with a photo required as evidence when it is dirty.',
      'Admin view with the full report history, evidence photos and the previous report for each dirty one; photos are compressed in the browser to under 1 MB before upload.',
      'Built with SvelteKit (Svelte 5, TypeScript) on Cloudflare Pages and Supabase (Auth, Postgres with RLS, private Storage). The evidence rule and report history are enforced in the database, and the UI is available in Spanish and English.'
    ]
  },
  {
    imgPaths: ['/images/projects/tramites.webp'],
    icon: 'siSpringboot',
    color: '#6DB33F',
    title: 'Trámites — citizen requests system on Azure',
    date: 'December 2026',
    responsibilities: [
      'Web app to send requests, permits and complaints to a public institution and follow them with a private code. Staff review each case, and every status change is recorded with its date and author.',
      'National ID numbers are stored encrypted, with the key in Azure Key Vault. Staff sign in with Microsoft Entra ID and need a role; the app reaches Azure SQL through a private endpoint, without passwords.',
      'Built with Java 21, Spring Boot 4 and Svelte 5. All the Azure infrastructure is Terraform code; it was deployed and tested end to end in December 2026. Demo project with sample data.'
    ]
  }
];

export const socialLinks = [
  { name: 'GitHub', icon: 'siGithub', href: 'https://github.com/luserv' },
  { name: 'Instagram', icon: 'siInstagram', href: 'https://www.instagram.com/luser.v2/' },
  { name: 'Facebook', icon: 'siFacebook', href: 'https://www.facebook.com/profile.php?id=61579794090838' },
  { name: 'Email', icon: 'mail', href: 'mailto:u3.dev@icloud.com' }
];

// Chiro lives on its own site; update here when it moves to a custom domain.
export const CHIRO_URL = 'https://chiro-4rs.pages.dev';
export const CONTACTS_URL = 'https://contacts-9m7.pages.dev';
export const PLANNER_URL = 'https://planner-etr.pages.dev';
