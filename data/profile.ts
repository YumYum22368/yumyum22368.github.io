// แก้ข้อมูลบนเว็บทั้งหมดที่ไฟล์นี้ไฟล์เดียว

export type Project = {
  name: string;
  description: string;
  tech: string[];
  repo?: string;
  demo?: string;
};

export const profile = {
  name: "Methe Sriwongkorakod",
  nickname: "T",
  role: "Senior Full Stack Developer",
  summary:
    "Full Stack Developer with 3+ years of experience building web and mobile applications with TypeScript, React/Next.js and Node.js. Led a 5-person development team delivering a customs declaration platform for import/export businesses, working closely with BA/SA, UX/UI and QA from requirements to production. Hands-on DevOps experience maintaining Kubernetes deployments and Jenkins CI/CD pipelines for 30+ services.",
  email: "methe22368@gmail.com",
  phone: "095-834-8228",
  phoneHref: "tel:+66958348228",
  github: "https://github.com/YumYum22368",
};

export const highlights = [
  { value: "3+", label: "years of experience" },
  { value: "5", label: "developers led" },
  { value: "30+", label: "services deployed with Kubernetes & Jenkins" },
];

export const experience = [
  {
    company: "TTT Brother Co., Ltd.",
    role: "Senior Software Developer (Full Stack)",
    period: "Sep 2023 – Nov 2026",
    points: [
      "Led a 5-person development team: assigned tasks, reviewed code and guided developers from design to production.",
      "Translated business requirements and change requests from BA/SA, UX/UI and QA into technical specifications, and managed delivery through UAT to production.",
      "Built core features of a customs declaration platform for import/export declarations, commercial invoices, document templates and automated email notifications using Next.js 14, React, TypeScript and Ant Design.",
      "Designed and maintained Node.js (Express) and Sequelize REST APIs for declaration, validation, master data, manifest and Open API services.",
      "Built a validation service with Kafka and Redis, and a search service on Elasticsearch.",
      "Delivered a modular ERP (Warehouse, HR, Talent, Ticket, Accounting), a web app with a companion React Native mobile app, and AI user/admin portals using React, Express, PostgreSQL and SQL Server.",
      "Wrote Python scripts for legacy data migration and Zoho data synchronization.",
      "Wrote Kubernetes manifests (Deployment, Service, Ingress) and maintained Jenkins CI/CD pipelines deploying 30+ services to UAT and production.",
      "Set up Docker Compose development environments, debugged issues across the full stack and wrote Jest unit tests.",
    ],
  },
];

export const skillIcons =
  "ts,js,py,react,nextjs,vite,tailwind,nodejs,express,sequelize,kafka,postgres,redis,elasticsearch,supabase,docker,kubernetes,jenkins,nginx,git,jest,figma";

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "SQL", "Python"] },
  {
    group: "Frontend",
    items: ["React", "Next.js", "React Native", "Vite", "Ant Design", "Tailwind CSS", "TanStack Query", "Zustand"],
  },
  { group: "Backend", items: ["Node.js (Express)", "REST API", "Sequelize ORM", "Kafka"] },
  {
    group: "Databases & Search",
    items: ["PostgreSQL", "Microsoft SQL Server", "Redis", "Elasticsearch", "Supabase"],
  },
  { group: "Testing", items: ["Jest"] },
  {
    group: "DevOps & Tools",
    items: ["Docker", "Docker Compose", "Kubernetes", "Jenkins CI/CD", "Nginx", "Git", "Figma"],
  },
  { group: "Spoken Languages", items: ["Thai (native)", "English (professional working proficiency)"] },
];

// เพิ่ม project ส่วนตัวที่นี่ ถ้ายังว่างหน้าเว็บจะแสดง "Coming soon"
export const projects: Project[] = [];

export const education = {
  school: "Sripatum University",
  degree: "B.Sc. Information Technology",
  graduated: "August 2022",
  gpax: "3.57",
};
