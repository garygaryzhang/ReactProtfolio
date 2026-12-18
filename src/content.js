// All site copy lives here, so wording can be changed without touching layout code.

export const profile = {
  name: "Gary Zhang",
  role: "Technical Lead · Senior Software Engineer",
  location: "Nashville, TN",
  company: "AllianceBernstein",
  email: "gary.zhangcheng@gmail.com",
  links: {
    github: "https://github.com/garygaryzhang",
    linkedin: "https://www.linkedin.com/in/gary-zhang-a66a50a9/",
    x: "https://twitter.com/CityBoyGary",
  },
};

export const hero = {
  eyebrow: "Tech Lead at AllianceBernstein",
  headline: "I build fintech platforms",
  headlineAccent: "and the AI agents that work inside them.",
  summary:
    "Technical Lead and Senior Software Engineer with 10+ years in fintech and enterprise software. I lead the team building the wealth planning platform for AllianceBernstein's $165B private wealth business.",
};

export const metrics = [
  { value: "10+", label: "years in fintech and enterprise software" },
  { value: "$165B", label: "private wealth business my platform serves" },
  { value: "5", label: "engineers on the team I lead" },
  { value: "20%+", label: "faster cycle time with AI coding agents" },
];

export const work = [
  {
    id: "map",
    kicker: "Wealth planning · Portfolio modeling",
    title: "Next-generation wealth planning platform",
    body:
      "Engineered the core portfolio allocation logic, translating AllianceBernstein's investment models into recommendations tailored to each client's goals and risk tolerance. Now bringing the platform to the web.",
    tags: ["Svelte 5", "SvelteKit 2", "ASP.NET Core", ".NET 10", "Dapper", "SQL Server"],
    size: "wide",
  },
  {
    id: "speed",
    kicker: "AI-assisted engineering",
    title: "Agents that test the product",
    body:
      "End-to-end UI tests that Cursor agents run on their own: importing accounts, modelling allocations and checking fee reports against reference PDFs. Reusable skills for product setup and fee updates.",
    stat: "20%+",
    statLabel: "faster on measured tasks",
    tags: ["Cursor", "AGENTS.md", "Python"],
  },
  {
    id: "mcp",
    kicker: "AI agents · Cloud",
    title: "MCP server for AI assistants",
    body:
      "Connects an internal AI agent, Cursor and Claude Code to portfolio and fee data, so they can answer questions and estimate fees.",
    tags: ["MCP", "Kubernetes", "Azure", "LLMs"],
  },
  {
    id: "agentic",
    kicker: "Agentic workflow",
    title: "Email to allocation",
    body:
      "Prototyped on the firm's internal AI platform: turns emailed client details and model requirements into a proposed portfolio allocation.",
    flow: ["Client email", "Model requirements", "Proposed allocation"],
    tags: ["Agentic AI", "LLMs"],
  },
  {
    id: "nlp",
    kicker: "NLP · Client service",
    title: "LLM intent recognition",
    body:
      "Replaced Microsoft LUIS with LLM-based intent recognition for a client-service chatbot, keeping its existing business logic intact.",
    tags: ["LLMs", "NLP", "Azure AI"],
  },
];

export const experience = [
  {
    company: "AllianceBernstein",
    location: "Nashville, TN",
    role: "Assistant Vice President, Programmer Analyst (Tech Lead)",
    note: "Promoted in 2025",
    period: "Nov 2021 — Present",
    points: [
      "Lead the five-person team building the wealth planning platform, overseeing architecture, technical design, code reviews and production releases.",
      "Mentor developers on software design, coding standards and engineering best practices, and train the team on investment product configuration and fee structures.",
      "Partnered with quantitative researchers on the firm's client allocation and capital-markets tools.",
      "Led the firmwide rollout of performance-based fees with AB's fee department.",
      "AB's lead in a 2025 AB/Equitable innovation program; both of our AI proposals reached the final presentation.",
    ],
    tags: ["C#", ".NET 10", "WPF", "Svelte", "SQL Server", "Azure", "MCP"],
  },
  {
    company: "EFC Systems, Inc.",
    location: "Brentwood, TN",
    role: "Full Stack Developer",
    period: "Aug 2017 — Nov 2021",
    points: [
      "Built MerchantAg, a desktop ERP for agricultural retailers, and its Windows service on .NET Framework 4.8 and WPF.",
      "Shipped MagMobile on Android, iOS and Windows with Xamarin, plus public REST APIs in ASP.NET Core documented with OpenAPI.",
    ],
    tags: ["C#", "WPF", "Xamarin", "ASP.NET Core", "SQL Server", "Azure DevOps"],
  },
  {
    company: "Marlabs Inc.",
    location: "Piscataway, NJ",
    role: "Full Stack .NET Developer",
    period: "Dec 2016 — Aug 2017",
    points: ["Built loan detail screens for borrowers with ASP.NET and React."],
    tags: ["ASP.NET", "React"],
  },
  {
    company: "Dealfar LLC",
    location: "Haslett, MI",
    role: ".NET Developer",
    period: "May 2016 — Dec 2016",
    points: ["Implemented role-based access for an insurance portal."],
    tags: ["ASP.NET MVC", "SQL Server"],
  },
];

export const education = [
  {
    school: "New Jersey Institute of Technology",
    degree: "M.S. Computer Science · GPA 3.80",
    period: "2014 — 2016",
  },
  {
    school: "Southwest University",
    degree: "B.E. Electronic Science and Technology",
    period: "2010 — 2014",
  },
];

export const stack = [
  { group: "Languages", items: ["C#", "Python", "SQL", "XAML"] },
  { group: "Backend", items: [".NET 10", "ASP.NET Core", "Dapper", "Entity Framework Core", "RabbitMQ"] },
  { group: "Frontend", items: ["Svelte 5", "SvelteKit 2", "WPF", "React", "Xamarin"] },
  { group: "Data", items: ["SQL Server", "Stored procedures", "Morningstar data"] },
  { group: "Cloud & DevOps", items: ["Azure", "AKS", "Azure DevOps", "CI/CD", "Git"] },
  { group: "AI", items: ["LLMs", "MCP", "LangChain", "Cursor", "Claude Code"] },
];

export const archive = [
  {
    title: "Cryptography algorithms",
    detail: "Enigma simulation, elliptic-curve Diffie-Hellman, El Gamal",
    stack: "C++",
    link: "https://github.com/garygaryzhang/Cryptography",
  },
  {
    title: "Supervised data mining classification",
    detail: "Naive Bayes vs. J48 decision trees",
    stack: "Java · R · Weka",
    link: "https://github.com/garygaryzhang/Supervised-Data-Mining-Classification",
  },
  {
    title: "Android chat app",
    detail: "Group chat app with a REST API on AWS",
    stack: "Java · AWS",
    link: "https://github.com/garygaryzhang/Android-Chatting-App",
  },
  {
    title: "Xamarin.Forms playground",
    detail: "Layouts, data access and MVVM",
    stack: "Xamarin.Forms",
    link: "https://github.com/garygaryzhang/XamarinHelloWorld",
  },
  {
    title: "AngularJS web application",
    detail: "Multi-page CRUD app with messaging",
    stack: "AngularJS · Bootstrap",
    link: "https://github.com/garygaryzhang/AngularJS-Application",
  },
  {
    title: "Student management system",
    detail: "Single-page CRUD app",
    stack: "jQuery · Bootstrap",
    link: "https://github.com/garygaryzhang/jQuery-Student-Management-System",
  },
];
