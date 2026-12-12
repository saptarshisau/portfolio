export const profile = {
  name: "Saptarshi Sau",
  first: "Saptarshi",
  last: "Sau",
  handle: "stellarZyon",
  location: "Kolkata, India",
  email: "saptarshisau09@gmail.com",
  gmail: "https://mail.google.com/mail/?view=cm&to=saptarshisau09@gmail.com",
  resume: "Saptarshi_Sau_Resume.pdf",
  // Swap this for your Google Calendar appointment booking page link once you create one
  // (Google Calendar > Create > Appointment schedule > Open booking page > copy link).
  calendar:
    "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Chat%20with%20Saptarshi%20Sau&details=Booked%20from%20saptarshi%27s%20portfolio&add=saptarshisau09%40gmail.com",
  roles: [
    "Full-stack developer",
    "LLM agents researcher",
    "LeetCode Knight",
    "Competitive programmer",
    "ACM chapter chairperson",
  ],
};

export const socials = [
  { label: "GitHub", href: "https://github.com/saptarshisau", handle: "saptarshisau" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/saptarshi-sau-97174a283/", handle: "saptarshi-sau" },
  { label: "Instagram", href: "https://www.instagram.com/saptarshi_sau_08", handle: "saptarshi_sau_08" },
  { label: "LeetCode", href: "https://leetcode.com/u/stellarZyon/", handle: "stellarZyon" },
  { label: "Codeforces", href: "https://codeforces.com/profile/stellarZyon", handle: "stellarZyon" },
  { label: "GeeksforGeeks", href: "https://www.geeksforgeeks.org/profile/saptarsh4h8t", handle: "saptarsh4h8t" },
];

export const stats = [
  { value: 2042, decimals: 0, suffix: "", label: "Peak LeetCode rating, Knight" },
  { value: 800, decimals: 0, suffix: "+", label: "Problems solved on LeetCode" },
  { value: 1202, decimals: 0, suffix: "", label: "Peak Codeforces rating, Pupil" },
  { value: 8.76, decimals: 2, suffix: "", label: "CGPA at Jadavpur University" },
];

export const research = {
  title: "Causal debugging for LLM agents",
  org: "Jadavpur University",
  role: "Research intern",
  period: "Nov 2026 to now",
  summary:
    "When an LLM agent fails a long task, which step actually broke it? I built a pipeline that finds the exact step, names the kind of mistake, and teaches a tiny model to flag it live.",
  pipeline: [
    { name: "Actor", detail: "Zero-shot Qwen3-4B agent acting in ALFWorld household tasks" },
    { name: "Environment", detail: "ALFWorld text worlds where every action is logged and replayable" },
    { name: "Replay labeller", detail: "A PDDL planner replays each step and tags it with a 6-type error taxonomy" },
    { name: "Critic", detail: "Qwen3-0.6B fine-tuned with LoRA on MLX, served over HTTP, flags errors as they happen" },
  ],
  findings: [
    {
      label: "Failed episodes rescued",
      bars: [
        { name: "Step-level feedback", value: 10, of: 12 },
        { name: "Resampling", value: 1, of: 12 },
      ],
      note: "Oracle study, p = 0.004",
    },
  ],
  f1: { from: 0.01, to: 0.91 },
};

export type Project = {
  name: string;
  tagline: string;
  period: string;
  stack: string[];
  points: string[];
  live?: string;
  code?: string;
  image?: string;
  mock?: "editor";
  accent: string;
};

export const projects: Project[] = [
  {
    name: "SwiftCart",
    tagline: "A full MERN store with payments, roles and a real admin dashboard.",
    period: "July 2026",
    stack: ["MongoDB", "Express", "React", "Node", "Redux Toolkit", "Tailwind", "Razorpay"],
    points: [
      "MVC REST API with search, filters, server-side pagination and checkout",
      "JWT in HTTP-only cookies, bcrypt and single-use SHA-256 reset tokens",
      "Razorpay with server-side HMAC-SHA256 verification, Cloudinary uploads",
      "RBAC admin: product CRUD, order tracking, auto stock deduction, review moderation",
    ],
    live: "https://swift-cart-hbk6.onrender.com",
    code: "https://github.com/saptarshisau/SWIFT-CART",
    image: "projects/swiftcart-home.webp",
    accent: "#7cc8ff",
  },
  {
    name: "iScribble",
    tagline: "A calm, friendly place to write and share blogs.",
    period: "June 2026",
    stack: ["React", "Redux Toolkit", "Tailwind", "Appwrite", "React Hook Form", "Vite"],
    points: [
      "Post CRUD with a TinyMCE editor on React Hook Form and image uploads",
      "Appwrite Auth, DB and Storage wrapped in singleton services behind one swappable API layer",
      "Session restore with Redux Toolkit and a reusable route guard for author-only edits",
    ],
    live: "https://i-scribble.vercel.app",
    code: "https://github.com/saptarshisau/IScribble",
    mock: "editor",
    accent: "#ffb3d1",
  },
];

export const skillGroups = [
  { name: "Languages", items: ["C++", "C", "Python", "JavaScript", "Java", "SQL", "HTML5", "CSS3"] },
  { name: "Frameworks", items: ["React", "Redux Toolkit", "Node.js", "Express.js", "Tailwind CSS", "React Hook Form"] },
  { name: "AI and agents", items: ["LLM Agents", "LoRA (MLX)", "Ollama", "Qwen3", "PDDL"] },
  { name: "Data and cloud", items: ["MongoDB", "MySQL", "Appwrite", "Cloudinary"] },
  { name: "Tools", items: ["Git", "GitHub", "Linux", "Postman", "Vercel", "Render", "VS Code"] },
];

export const coding = [
  {
    site: "LeetCode",
    href: "https://leetcode.com/u/stellarZyon/",
    title: "Knight",
    rating: 2042,
    ratingLabel: "max rating",
    detail: "800+ problems solved. Rank 3,690 of 41K in Weekly Contest 519.",
    max: 2500,
  },
  {
    site: "Codeforces",
    href: "https://codeforces.com/profile/stellarZyon",
    title: "Pupil",
    rating: 1202,
    ratingLabel: "max rating",
    detail: "Regular in Div. 2 and Div. 3 rounds.",
    max: 2500,
  },
  {
    site: "GeeksforGeeks",
    href: "https://www.geeksforgeeks.org/profile/saptarsh4h8t",
    title: "Solver",
    rating: null,
    ratingLabel: "",
    detail: "Practice problems and DSA streaks.",
    max: 0,
  },
];

export const achievements = [
  { big: "Top 9%", text: "Rank 3,690 of 41,000+ in LeetCode Weekly Contest 519" },
  { big: "Top 8", text: "Of 50+ teams in both Pass The Baton (CP) and Snap Syntax (frontend) at Srijan Techfest 2026" },
  { big: "Top 5", text: "Of 60 teams in Cypher 3331, a cryptography and cipher-solving event by IEEE Jadavpur University" },
  { big: "Chair", text: "Chairperson of the ACM Student Chapter, Jadavpur University, since Sep 2026" },
];

export const education = [
  { place: "Jadavpur University", what: "B.E. Information Technology", when: "2024 to 2028", score: "CGPA 8.76" },
  { place: "South Point High School", what: "Class XII, AISSCE", when: "", score: "93.2%" },
  { place: "South Point High School", what: "Class X, AISSE", when: "", score: "98.2%" },
];

export const coursework = [
  { code: "DSA", name: "Data Structures and Algorithms", note: "Graphs, DP, greedy, segment trees" },
  { code: "OS", name: "Operating Systems", note: "Processes, scheduling, memory, concurrency" },
  { code: "DBMS", name: "Database Management Systems", note: "Relational design, SQL, transactions" },
  { code: "CN", name: "Computer Networks", note: "TCP/IP, routing, HTTP and sockets" },
  { code: "OOP", name: "Object Oriented Programming", note: "Classes, interfaces, design patterns" },
  { code: "SE", name: "Software Engineering", note: "Requirements, testing, shipping in teams" },
];
