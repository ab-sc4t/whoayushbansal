export const profile = {
  name: "Ayush Bansal",
  title: "Software Development Engineer",
  focus: "Backend & MLOps Infrastructure",
  location: "India",
  email: "hello.ayushbansal@gmail.com",
  phone: "+91 7291865367",
  github: "ab-sc4t",
  githubUrl: "https://github.com/ab-sc4t",
  linkedin: "ayush-bansal26",
  linkedinUrl: "https://linkedin.com/in/ayush-bansal26",
  summary:
    "Backend engineer focused on performance optimization, ML model serving, and cloud infrastructure. Currently SDE1, building production inference systems and APIs at scale.",
};

export const stats = [
  { value: "2.5–3×", label: "throughput gain identified" },
  { value: "250ms", label: "p99 latency cut" },
  { value: "70–80%", label: "docker image size reduction" },
  { value: "~$2,000", label: "projected infra savings" },
];

export const experience = [
  {
    id: "hv-sde1",
    company: "HyperVerge",
    role: "SDE1",
    start: "Jul 2026",
    end: "Present",
    current: true,
    summary: "",
    bullets: [],
    stack: ["Python", "Node.js", "Triton", "Docker", "Terraform", "AWS"],
  },
  {
    id: "hv-intern",
    company: "HyperVerge",
    role: "SDE Intern",
    start: "Jan 2026",
    end: "Jun 2026",
    current: false,
    summary:
      "Building production inference systems and backend APIs at scale for HyperVerge's identity platform.",
    bullets: [
      "Identified a 2.5–3× throughput gain and ~$2,000 in projected infrastructure cost savings (proof-of-concept stage) via independent bottleneck analysis on GPU-accelerated inference workloads.",
      "Cut production API p99 latency by 250ms by profiling backend services across the Python and Node.js layers and systematically eliminating bottlenecks.",
      "Increased core inference service throughput by refactoring execution paths and optimizing data structure usage and resource scheduling.",
      "Improved MLOps efficiency by identifying a preprocessing pipeline that preserved model accuracy while minimizing response latency and CPU/GPU load.",
      "Accelerated model execution by integrating Triton Inference Server with GPU acceleration and JIT compilation (TorchScript/XLA) for scalable, production-grade model serving.",
      "Reduced Docker image size and build time by 40–50% by redesigning Dockerfiles and containerization strategy; managed AWS infrastructure (EC2, S3, SNS, CloudWatch) and Terraform-provisioned environments for CI/CD-driven deployments.",
    ],
    stack: ["Python", "Node.js", "Triton", "Docker", "Terraform", "AWS", "CI/CD"],
  },
  {
    id: "mnd",
    company: "MyNextDeveloper",
    role: "Software Development Intern",
    start: "May 2025",
    end: "Jul 2025",
    current: false,
    summary:
      "End-to-end feature ownership on a referral platform and real-time captioning system.",
    bullets: [
      "Gave the product team real-time visibility into referral performance by building an end-to-end referral system with a super-admin dashboard tracking invite status, reward tiers, and conversion metrics.",
      "Delivered accurate live captioning under real-world conditions (silence, overlapping speech) using the Web Speech API, with correctly timestamped VTT subtitles persisted to the backend.",
      "Lowered API response latency by designing and optimizing Express.js endpoints and database interaction patterns, maintaining clean separation of concerns across service layers.",
    ],
    stack: ["Express.js", "Web Speech API", "REST APIs"],
  },
  {
    id: "rawcubes",
    company: "RawCubes",
    role: "FullStack Intern",
    start: "Dec 2024",
    end: "Jan 2025",
    current: false,
    summary: "UI performance and API refinement on a high-volume product surface.",
    bullets: [
      "Improved UI responsiveness and reduced response time on high-volume operations by engineering interfaces in React.js/Redux and tuning MongoDB queries and aggregation pipelines.",
      "Cut bug resolution turnaround by collaborating directly with backend teams to refine APIs and debug production issues.",
    ],
    stack: ["React.js", "Redux", "MongoDB"],
  },
  {
    id: "nexturn",
    company: "Nexturn",
    role: "Frontend Intern",
    start: "Jun 2024",
    end: "Jul 2024",
    current: false,
    summary: "Frontend revamp focused on rendering speed and navigation clarity.",
    bullets: [
      "Improved UI responsiveness and rendering speed by revamping the frontend in React.js and migrating styling from Tailwind CSS to Material-UI for consistency.",
      "Improved feature discoverability and reduced page-load overhead by building a search dialog with active navigation highlighting and removing unused CSS.",
    ],
    stack: ["React.js", "Material-UI", "Tailwind CSS"],
  },
];

export const education = [
  {
    school: "Jaypee Institute of Information Technology, Noida",
    detail: "B.Tech in Computer Science: GPA 8.5",
    period: "2022 – 2026",
  },
  {
    school: "Sachdeva Public School, Delhi",
    detail: "XII CBSE: 97%",
    period: "2006 – 2022",
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["C", "C++", "JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    group: "Tech Stack",
    items: [
      "FastAPI",
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
      "Material UI",
      "Web Speech API",
      "React Flow",
    ],
  },
  {
    group: "Databases & Tools",
    items: [
      "MySQL",
      "Sequelize",
      "MongoDB",
      "PostgreSQL",
      "Prisma",
      "Amazon S3",
      "Git",
      "Postman",
    ],
  },
  {
    group: "DevOps",
    items: [
      "Docker",
      "Terraform",
      "AWS (EC2, S3, SNS, CloudWatch)",
      "CI/CD (GitHub Actions)",
      "Linux",
    ],
  },
  {
    group: "Inference & ML Infra",
    items: [
      "Triton Inference Server",
      "GPU Acceleration",
      "JIT Compilation (TorchScript / XLA)",
      "MLOps",
    ],
  },
  {
    group: "Practices",
    items: [
      "REST APIs",
      "Fullstack Architecture",
      "Code Optimization",
      "JWT Auth",
      "State Management",
    ],
  },
];

export const projects = [
  {
    id: "p1",
    title: "Project One",
    description:
      "Placeholder description — swap in a real project summary here. Two to three sentences on the problem, the approach, and the outcome.",
    tags: ["Python", "FastAPI", "AWS"],
  },
  {
    id: "p2",
    title: "Project Two",
    description:
      "Placeholder description — swap in a real project summary here. Two to three sentences on the problem, the approach, and the outcome.",
    tags: ["React", "Node.js", "PostgreSQL"],
  },
  {
    id: "p3",
    title: "Project Three",
    description:
      "Placeholder description — swap in a real project summary here. Two to three sentences on the problem, the approach, and the outcome.",
    tags: ["Docker", "Triton", "GPU"],
  },
  {
    id: "p4",
    title: "Project Four",
    description:
      "Placeholder description — swap in a real project summary here. Two to three sentences on the problem, the approach, and the outcome.",
    tags: ["TypeScript", "Next.js", "Prisma"],
  },
];
