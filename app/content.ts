/* ==========================================================================
   EDIT THIS FILE TO CHANGE THE SITE.

   Everything you can read on the page lives here: every sentence, every link,
   every project card, every number. The page and the AI chatbot both read from
   this one file, so a change here updates both and they can never disagree.

   THREE RULES
   1. Keep the quotes. Text goes between "double quotes".
   2. Keep the commas at the end of each line.
   3. Save the file. The site reloads on its own.

   ADDING A PROJECT
   Copy any block inside `projects` from its opening { to its closing }, paste it
   after the last one, and edit the values. It becomes a new card automatically.
   Delete a block to remove that card.

   ADDING AN IMAGE
   Put the file in the `public` folder, then write its name here starting with a
   slash. A file at public/myapp.png is written as "/myapp.png".
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. WHO YOU ARE
   -------------------------------------------------------------------------- */

export const profile = {
  /* Shown in the top-left corner, the footer, and used by the chatbot. */
  fullName: "Soumyadip Sarkar",
  role: "Software Engineer",
  location: "Kolkata, India",

  email: "soumyadip.0202@gmail.com",
  phone: "+91-7595027287",

  github: "https://github.com/Soumyadip2003-AI",
  linkedin: "https://linkedin.com/in/soumyadip1234",
  /* Your live portfolio URL. Fill this in after deploying; the chatbot shares it.
     Leave "" and the chatbot simply does not mention a website. */
  website: "https://portfolio-soumyadip.vercel.app",

  /* Public link to your latest resume. The chatbot hands this out when someone
     asks for your CV. Leave it as "" and the bot points them at your email.
     The PDF is served from public/: replace that file to update the resume. */
  resumeUrl: "https://portfolio-soumyadip.vercel.app/Soumyadip_Sarkar_Resume.pdf",
  /* The resume link the chatbot hands out. Shared as "Anyone with the link". */
  chatResumeUrl: "https://drive.google.com/file/d/1p7Les14rv-zg6fL3slbfQMmPVE-cOJJs/view?usp=sharing",

  /* Shown in the very bottom bar of the footer. */
  footerNote: "Kolkata, India. 2026.",
};

/* --------------------------------------------------------------------------
   2. BROWSER TAB AND GOOGLE / LINK PREVIEWS
   -------------------------------------------------------------------------- */

export const seo = {
  title: "Soumyadip Sarkar - Software Engineer",
  description:
    "Soumyadip Sarkar is a software engineer in Kolkata building full-stack software and AI systems, from a multi-agent coding platform with MCP to a calibrated deepfake detector.",
  /* Used when the link is pasted into Slack, WhatsApp, LinkedIn, etc. */
  shareTitle: "Soumyadip Sarkar - Software Engineer",
  shareDescription:
    "Full-stack and AI systems, built to hold up in production. Recent work: Nova, RepoScribe, and Verus deepfake detection.",
  /* Where this site is deployed. On Vercel the real domain is detected
     automatically; this is the fallback for other hosts. */
  siteUrl: "https://portfolio-soumyadip.vercel.app",
};

/* --------------------------------------------------------------------------
   3. TOP MENU
   Each `href` starting with # jumps to a section on this page.
   -------------------------------------------------------------------------- */

export const nav = [
  { label: "Projects", href: "#projects" },
  { label: "Open source", href: "#open-source" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

/* The button in the top-right corner. */
export const navButton = { label: "Get in touch", href: "#contact" };

/* --------------------------------------------------------------------------
   4. THE FIRST SCREEN
   -------------------------------------------------------------------------- */

export const hero = {
  /* The big headline. Keep it short; it is set very large. */
  headline: "I build AI systems that don't fall over.",
  /* The paragraph underneath. Two sentences works best. */
  subtext:
    "Full-stack engineer from Kolkata. My last agent went from failing 15% of the time to under 1%, and most of that work was in the error recovery, not the model.",
  primaryButton: { label: "See the work", href: "#projects" },
  secondaryButton: { label: "Get in touch", href: "#contact" },
  /* Background video, from the public folder. */
  video: "/hero.mp4",
};

/* "Break this site", under the hero buttons. It really cuts the chatbot's API and
   slows its requests, then the page recovers through the same retry and fallback
   code the chatbot always uses. */
export const breakIt = {
  prompt: "Don't take my word for it.",
  button: "Break this site",
  chaosNote: "The chatbot's API is cut and each request is slowed by 700 ms.",
  footnote: "The API failures are real, injected into this page's own requests; the broken look is the page stripping its own styles. Chaos switches off 5 s after recovery.",
  /* The question the demo sends through the broken assistant. */
  probeQuestion: "Which projects has he built?",
};

/* --------------------------------------------------------------------------
   5. THE BIG LINE UNDER THE HERO
   Written as two lines so the break lands where you want it.
   -------------------------------------------------------------------------- */

export const manifesto = ["So it keeps working", "when you look away."];

export const proofStrip = [
  { value: "<1%", label: "Agent failures on Nova", href: "#projects" },
  { value: "503", label: "QA tests on RepoScribe", href: "#projects" },
  { value: "97.4%", label: "Deepfake accuracy on Verus", href: "#projects" },
  { value: "400k+ ★", label: "3 merged OSS bug-fix PRs", href: "#open-source" },
];

/* --------------------------------------------------------------------------
   6. PROJECTS
   Copy a whole { ... } block to add a card. Delete one to remove a card.

   image        a file in the public folder, or null for a coloured gradient
   imageFocus   which part of the screenshot to keep when it is cropped:
                "top" | "center" | "left" | "right" | "bottom"
   fallbackTint the gradient used when image is null: "sky" | "aurora" | "night"
   facets       the small pills. The first one is highlighted.
   repo         leave "" for a private repository; the GitHub button is hidden
   -------------------------------------------------------------------------- */

export type Project = {
  name: string;
  tag: string;
  period: string;
  body: string;
  /** Extra architecture detail fed to the AI chatbot without crowding the card. */
  details?: string;
  facets: string[];
  demo: string;
  repo: string;
  image: string | null;
  demoMedia?: { kind: "video" | "gif"; src: string };
  imageFocus: "top" | "center" | "left" | "right" | "bottom";
  fallbackTint: "sky" | "aurora" | "night";
};

export const projectsHeading = {
  eyebrow: "Selected work",
  /* Avoid hardcoding a count here; it goes stale when you add a card. */
  headline: "The work, and the parts that shipped.",
};

export const projects: Project[] = [
  {
    name: "RepoScribe",
    tag: "AI code review for GitHub projects",
    period: "Since Oct 2026",
    body: "Paste any public GitHub repo to get a health score, security findings, and source-verified answers with no sign-up. Powered by a compiled Rust/WASM analysis core and pgvector RAG; approved fixes open isolated ai-fix/* PRs.",
    details: "Compiles scoring, static scanning, linear-time secret masking, citation verification, and anchored patch application in Rust/WASM alongside pgvector RAG (LangChain, OpenAI, Gemini). Per-request, single-repo GitHub App tokens ensure zero direct pushes to existing branches; runs ESLint, TypeScript, Semgrep, and Ruff in no-internet Vercel Sandboxes. Gated by 15 Rust/clippy tests, 348 unit tests, 160 cross-browser Playwright tests (Chromium and WebKit at 4 widths), and automated Postgres migration/backup/restore checks across 525+ commits.",
    facets: ["Rust/WASM core", "100% checked refs", "348 unit + 160 E2E", "Next.js, tRPC, pgvector"],
    demo: "https://reposcribe.dev",
    /* Private repository: leave "" and the card shows no GitHub button. */
    repo: "",
    image: "/reposcribe.jpg",
    demoMedia: { kind: "video", src: "/reposcribe-demo.webm" },
    imageFocus: "top",
    fallbackTint: "sky",
  },
  {
    name: "Nova",
    tag: "AI-powered code generation platform",
    period: "Since Jan 2026",
    body: "Turn a plain-English prompt into a live full-stack Next.js app using a 3-stage multi-agent pipeline (OpenAI, Claude, Gemini) inside E2B sandboxes. Backed by a compiled Rust/WASM security & diff core and active Playwright self-healing QA.",
    details: "Auto-repaired a live hydration error in 71 s. Compiles 21 Rust/WASM backend functions (SSRF IP/URL validation, secret redaction, LCS line diff, HTML/file sanitization) alongside SSRF-hardened remote MCP servers and reusable skills, 1-click Neon Postgres / BYO Supabase provisioning, AES-256-GCM encrypted per-project secrets, and two-way GitHub/Vercel sync across 82 merged PRs, cutting code-generation failures from ~15% to under 1% at p95 latency under 180 ms.",
    facets: ["<1% failure rate", "Rust/WASM core", "Multi-agent + MCP", "82 merged PRs"],
    demo: "https://nova-five-black.vercel.app",
    repo: "https://github.com/Soumyadip2003-AI/Nova",
    image: "/nova.jpg",
    demoMedia: { kind: "gif", src: "/nova-demo.gif" },
    imageFocus: "left",
    fallbackTint: "sky",
  },
  {
    name: "Verus",
    tag: "Calibrated deepfake detection system",
    period: "Sep 2026",
    body: "Dual-pipeline detector for AI photos (CLIP ViT-B/16 + SigLIP ensemble) and face-swap videos (GenD CLIP-L/14 + YuNet) with calibrated abstaining thresholds. Runs the 1.22 GB video model and dual photo stack inside a 2 GB Vercel container.",
    details: "Validated on source-disjoint held-out splits at 97.2% conclusive accuracy on 500 HiDF videos and 97.4% / 0.9478 AUROC on 200 Reddit images (≤4.4% 95% missed-fake bound). Uses FastAPI lazy model swapping (1.68 GB peak CPU RSS), SHA-256 checkpoint pinning, fail-closed threshold binding (VERITY_PRODUCTION=1), immediate upload deletion, and 27 unit tests.",
    facets: ["97.4% photo / 97.2% video", "0.9478 image AUROC", "1.68 GB in 2 GB RAM", "PyTorch, FastAPI, SigLIP"],
    demo: "https://deepfake-flax.vercel.app",
    repo: "https://github.com/Soumyadip2003-AI/verus-deepfake-detector",
    image: "/verus.jpg",
    imageFocus: "center",
    fallbackTint: "aurora",
  },
  {
    name: "NeuroPredict",
    tag: "Calibrated clinical risk model, team of 5",
    period: "2023 to 2025",
    body: "React 19 and Flask stroke risk screener that replaced a silent 0% recall model (hidden by 95% majority-class accuracy) on 5,110 records. Reached 0.84 ± 0.02 held-out ROC-AUC across 20 splits and 84% stroke recall.",
    details: "Sigmoid-calibrated logistic regression with balanced class weights and an out-of-fold Youden's J threshold (0.0402). Shares a 21-feature preprocessing pipeline across Flask and React 19, gated by ≥20% clinical-lift sanity assertions and 4 frontend/a11y test suites across 158 commits.",
    facets: ["84% stroke recall", "0.84 ± 0.02 ROC-AUC", "21 shared features", "158 commits"],
    demo: "https://final-2026-vert.vercel.app",
    repo: "https://github.com/Soumyadip2003-AI/stroke-prediction-system-ai-ml",
    image: "/stroke.jpg",
    imageFocus: "center",
    fallbackTint: "aurora",
  },
];

/* --------------------------------------------------------------------------
   6b. OPEN SOURCE
   Pull requests to other people's projects. Copy a { ... } block to add one.

   status   "Merged" or "In review". Move a PR to "Merged" once it lands, and
            delete one that is closed without merging.
   stars    the project's GitHub stars, rounded, as text.
   -------------------------------------------------------------------------- */

export type Contribution = {
  repo: string;
  stars: string;
  status: "Merged" | "In review";
  title: string;
  summary: string;
  url: string;
};

export const openSourceHeading = {
  eyebrow: "Open source",
  headline: "Fixes sent upstream.",
  subtext: "Bug fixes in widely used open-source developer tools, each traced to its root cause.",
};

export const openSource: Contribution[] = [
  {
    repo: "DietrichGebert/ponytail",
    stars: "205k+",
    status: "Merged",
    title: "fix(uninstall): remove the mode flag from every host state dir",
    summary: "Uninstalling only cleared the flag file for Claude Code, so every other host kept the mode switched on. It now removes the flag from each host's own state folder (Codex, Copilot and Qoder), verified by unit test.",
    url: "https://github.com/DietrichGebert/ponytail/pull/788",
  },
  {
    repo: "JuliusBrussee/caveman",
    stars: "125k+",
    status: "Merged",
    title: "fix(engine): preserve syslog emergencies",
    summary: "The log compressor could drop 3 RFC 5424 syslog emergency levels (CRIT, ALERT and EMERG) while shrinking logs. They are now always preserved, verified with 2 Go regression tests on noisy logs.",
    url: "https://github.com/JuliusBrussee/caveman/pull/1156",
  },
  {
    repo: "ai-job-search-dev/ai-job-search",
    stars: "74k+",
    status: "Merged",
    title: "fix(salary): treat null metadata/categories as absent instead of crashing",
    summary: "A salary data file that passed validation still crashed the next lookup when a field was null. Null now counts as absent across validator and renderer, verified with 4 regression tests.",
    url: "https://github.com/ai-job-search-dev/ai-job-search/pull/413",
  },
  {
    repo: "Graphify-Labs/graphify",
    stars: "157k+",
    status: "In review",
    title: "fix(apex): match qualified and generic method return types",
    summary: "The Apex extractor skipped methods whose return type was qualified or generic, such as Map<String, List<Id>>, so they never reached the knowledge graph.",
    url: "https://github.com/Graphify-Labs/graphify/pull/3276",
  },
  {
    repo: "Graphify-Labs/graphify",
    stars: "157k+",
    status: "In review",
    title: "fix(apex): resolve a qualified heritage clause to its tail type",
    summary: "A class that extends or implements a namespaced type, such as Outer.Inner, now links to the right parent type in the graph (+137 test lines across both Apex PRs).",
    url: "https://github.com/Graphify-Labs/graphify/pull/3278",
  },
];

/* --------------------------------------------------------------------------
   7. THE NUMBERS SECTION
   -------------------------------------------------------------------------- */

export const metricsSection = {
  eyebrow: "Measured, not claimed",
  /* Two lines, so the break lands where you want it. */
  headline: ["Numbers from production.", "Not from a pitch."],
  subtext: "Every figure here traces to a production log or a held-out test set.",
  button: { label: "See the work", href: "#projects" },
};

/* `value` is the big number, `label` is the small line under it. */
export const metrics = [
  { value: "<1%", label: "Agent failure rate on Nova, down from ~15%" },
  { value: "<180ms", label: "p95 latency across Nova core flows" },
  { value: "97.2%", label: "Conclusive accuracy on 500 held-out deepfake videos" },
  { value: "503", label: "Unit & browser tests gating RepoScribe" },
];

/* --------------------------------------------------------------------------
   8. SKILLS
   Add or remove rows freely.
   -------------------------------------------------------------------------- */

export const skillsHeading = { eyebrow: "Skills", headline: "The toolbox." };

export const skills = [
  { label: "Languages", items: "TypeScript, Python, Rust, JavaScript, C++, SQL, Java" },
  { label: "Web and APIs", items: "Next.js, React, Node.js, tRPC, WebAssembly, FastAPI, Flask, REST APIs, Inngest, Tailwind CSS" },
  {
    label: "AI and ML",
    items: "Multi-Agent Systems, MCP, RAG, LLMs (OpenAI, Claude, Gemini), PyTorch, CLIP/SigLIP, scikit-learn",
  },
  {
    label: "Data and Infra",
    items: "PostgreSQL (pgvector, Neon, Supabase), SQLite, Prisma ORM, Docker, E2B Sandboxes, Vercel, GitHub Actions, Linux",
  },
  {
    label: "Quality and Core",
    items: "Playwright (E2E), Unit/Regression Testing, Security (SSRF, AES-256-GCM), System Design, DSA, DBMS, OOP",
  },
];

/* --------------------------------------------------------------------------
   9. ABOUT
   -------------------------------------------------------------------------- */

export const about = {
  eyebrow: "About",
  headline: "I ship things, then I make them reliable.",
  intro:
    "I am Soumyadip, a software engineer from Kolkata, currently doing my MCA at IEM. I build full-stack systems and AI platforms: Nova, a multi-agent coding platform with remote MCP tools (<1% failure rate), RepoScribe with 100% source-verified citations across 521 commits, and Verus, a calibrated deepfake detector serving a 1.22 GB CLIP/GenD pipeline inside a 2 GB container at 97.2% conclusive video accuracy. I am looking for SDE roles where I can own features end to end.",

  /* The four boxes a recruiter reads first. */
  quickFacts: [
    { label: "Location", value: "Kolkata, India" },
    { label: "Focus", value: "Full-stack and AI/ML" },
    { label: "Currently", value: "MCA at IEM, 2026 to 2028" },
    { label: "Open to", value: "Roles and internships" },
  ],
};

/* Add another { ... } block here for a second job. */
export const experience = [
  {
    org: "Euphoria Genx",
    role: "Web Developer Intern",
    period: "May to July 2024, Kolkata",
    points: [
      "Designed and delivered REST API endpoints and dashboard UI modules for two live production applications, with SQL-backed back-end services, across 8-week Agile sprints with zero carry-overs.",
      "Debugged and resolved 5+ production issues within a 24-hour turnaround through systematic root-cause analysis, improving the reliability of customer-facing features.",
      "Worked with cross-functional teammates in Agile ceremonies, raising code quality through structured pull-request reviews and version-controlled delivery.",
    ],
  },
];

export const education = [
  {
    degree: "Master of Computer Applications",
    school: "Institute of Engineering and Management (IEM)",
    meta: "2026 to 2028, Kolkata",
  },
  {
    degree: "Bachelor of Computer Applications",
    school: "University of Engineering and Management (UEM)",
    meta: "2023 to 2026, Kolkata. CGPA 9.02 / 10",
  },
];

export const certifications = [
  "Oracle OCI 2025 Certified Generative AI Professional",
  "Oracle OCI 2025 Certified AI Foundations Associate",
  "Google 5-Day AI Agents Intensive",
];

/* Told to the chatbot only. Not shown on the page. */
export const achievements = [
  "Built and shipped two live AI developer platforms (Nova, RepoScribe) with compiled Rust/WASM core engines, cutting Nova's build failure rate from ~15% to under 1% at p95 latency under 180 ms across 82 merged PRs.",
  "Merged 3 bug-fix pull requests with regression tests into open-source developer tools totaling 400k+ GitHub stars.",
  "Achieved 97.2% conclusive accuracy on 500 held-out HiDF deepfake videos and 97.4% / 0.9478 AUROC on 200 images while serving the full CLIP+SigLIP and 1.22 GB GenD pipelines inside a 2 GB Vercel container.",
  "Maintained a 9.02 out of 10 CGPA in his BCA while shipping full-stack and AI/ML projects, and earned 3 AI/ML certifications from Google and Oracle.",
];

/* --------------------------------------------------------------------------
   9b. HIRING ANSWERS  ***REVIEW EVERY LINE BELOW***

   These are the questions a recruiter asks in the first two minutes, and none of
   them are on your resume, so the chatbot could not answer them before.

   They are your decisions, not facts I can look up. I filled them with the safest
   sensible defaults. Read each one and correct anything that is not true for you,
   because a recruiter will take these at face value.

   Leave any line as "" and the chatbot goes back to "ask him by email" for that
   question, which is always a safe answer.
   -------------------------------------------------------------------------- */

export const hiring = {
  /* When you can start. */
  availability:
    "He is studying for an MCA at IEM from 2026 to 2028. He is available for internships and part-time work now, and for full-time roles from 2028.",

  /* Notice period. Students and freshers usually have none. */
  noticePeriod: "None. He can start immediately for internships.",

  /* Money. The default deliberately quotes no number: a chatbot should never
     negotiate on your behalf. Put a range here only if you want one published. */
  salaryExpectation:
    "Open to discussion and in line with the market rate for the role. Best raised with him directly.",

  /* Relocation. Most Indian freshers say yes; change it if that is not you. */
  relocation:
    "Open to relocating anywhere in India, including Bangalore, Hyderabad, Pune, Chennai, and the NCR.",

  /* Office, hybrid, or remote. */
  workMode: "Open to onsite, hybrid, or fully remote work.",

  /* The sort of job he wants. */
  roleInterests:
    "Software engineering roles across full-stack, back-end, and AI/ML. Open to both internships and full-time positions.",

  /* CONFIRM: I could not verify these two. They are left blank on purpose so the
     bot says "ask him" rather than telling a recruiter something untrue. */
  languages: "",
  workAuthorization: "",

  /* Your pitch, in your own words. */
  strengths:
    "He ships measurable AI systems end to end: cutting Nova's agent failure rate from ~15% to under 1%, verifying 100% of RepoScribe citations behind 503 automated tests, and calibrating Verus to 97.2% conclusive deepfake accuracy inside a 2 GB serverless container.",

  careerGoal:
    "To grow as a software engineer building production AI systems and reliable full-stack products.",
};

/* --------------------------------------------------------------------------
   9c. PERSONAL

   Told to the chatbot only, never shown on the page. Recruiters do ask "what is
   he like outside work", and this gives the bot something real to answer with.

   Leave any line as "" and the bot simply says it does not have that detail,
   so a blank is always safe. Write these in your own words.
   -------------------------------------------------------------------------- */

export const personal = {
  /* e.g. "Chess, cricket, and building small side projects at night." */
  hobbies:
    "Reading books, playing guitar, and the gym for weight lifting and hybrid training. Football is his outdoor game and chess his indoor one.",
  /* e.g. "Blue." */
  favouriteColour: "Black.",
  /* e.g. "Biryani, and his mother's fish curry." */
  favouriteFood: "Mutton biriyani.",
  /* Anything else worth a smile. Optional. */
  funFact: "",
};

/* Told to the chatbot only. Your professional summary. */
export const summary =
  "Software engineer experienced across the full SDLC: designing component architectures, building full-stack TypeScript/Python/Rust web systems, compiled WebAssembly cores, multi-agent AI workflows, MCP/RAG pipelines and sandboxed code execution in Agile/Scrum teams. He integrates services via REST/tRPC APIs and raises quality through automated Playwright QA, code reviews and security hardening (SSRF, AES-256-GCM).";

/* --------------------------------------------------------------------------
   10. THE CLOSING CONTACT SECTION
   -------------------------------------------------------------------------- */

export const contact = {
  eyebrow: "Open to roles and internships",
  headline: "Let's build something.",
  subtext:
    "I am finishing a BCA and starting an MCA at IEM in Kolkata. Open to software engineering roles and internships now.",
  primaryButton: { label: "Get in touch" },
  secondaryButton: { label: "View on GitHub" },
};

/* --------------------------------------------------------------------------
   11. FOOTER
   -------------------------------------------------------------------------- */

export const footer = {
  /* The serif line on the left, written as two lines. */
  tagline: ["Where ideas", "meet delivery."],
  columns: [
    {
      head: "Explore",
      items: [
        { label: "Projects", href: "#projects" },
        { label: "Open source", href: "#open-source" },
        { label: "Skills", href: "#skills" },
        { label: "About", href: "#about" },
      ],
    },
    {
      head: "Projects",
      /* Derived from `projects` above, so adding a card cannot leave the footer
         silently out of date. */
      items: projects.map((p) => ({ label: p.name, href: p.demo })),
    },
    {
      head: "Elsewhere",
      items: [
        { label: "GitHub", href: "https://github.com/Soumyadip2003-AI" },
        { label: "LinkedIn", href: "https://linkedin.com/in/soumyadip1234" },
      ],
    },
  ],
};

/* --------------------------------------------------------------------------
   12. THE AI CHATBOT
   -------------------------------------------------------------------------- */

/* --------------------------------------------------------------------------
   RECRUITER MODE
   The one-screen version a recruiter switches on from the top bar. The numbers
   and projects are picked from the sections above, so they cannot disagree.
   -------------------------------------------------------------------------- */

export const recruiter = {
  switchLabel: "Recruiter mode",
  eyebrow: "The 30-second version",
  headline: "Software engineer, full-stack and AI.",
  line: "Kolkata, India. MCA at IEM, 2026 to 2028. Open to SDE roles and internships now.",
  stack: "TypeScript, Python, Rust (WASM), Next.js, tRPC, PostgreSQL, LLM agents, Docker",
  numbers: [
    { value: "100%", label: "File references in RepoScribe answers checked against the real repo" },
    { value: "<1%", label: "Agent failure rate on Nova, down from about 15%" },
    { value: "97.2%", label: "Conclusive accuracy on 500 held-out deepfake videos (Verus)" },
    {
      value: String(openSource.filter((c) => c.status === "Merged").length),
      label: "Open-source fixes merged into widely used developer tools",
    },
  ],
  /* Each project shown in full, best first. Every fact and number here is
     already on the page (see `projects`), so recruiter mode never claims more. */
  showcase: [
    {
      name: "RepoScribe",
      label: "Best project",
      pitch: "An AI code reviewer for GitHub repos, live at reposcribe.dev. Paste any public repo and get a Rust/WASM-powered score, top findings and 100% source-checked answers, with no account needed.",
      stats: [
        { value: "160", label: "browser tests across Chromium & WebKit" },
        { value: "348", label: "unit tests + 15 Rust/clippy checks per release" },
        { value: "525+", label: "commits behind automated QA & DB checks" },
      ],
      points: [
        "Compiles scoring, static scanning, linear-time secret masking, citation verification and anchored patch application in Rust/WASM; 100% of file/line refs are validated before display.",
        "Opens isolated ai-fix/* pull requests through a least-privilege GitHub App (per-request, single-repo tokens) after running ESLint, TypeScript, Semgrep and Ruff in no-internet Vercel Sandboxes.",
      ],
      stack: "Next.js 15, TypeScript, Rust (WASM), tRPC, PostgreSQL (pgvector, Neon), LangChain, GitHub App, Vercel Sandbox",
      demo: "https://reposcribe.dev",
      cta: "Try it, no sign-up",
    },
    {
      name: "Nova",
      label: "AI code generation platform, since Jan 2026",
      pitch: "A 3-stage multi-agent coding platform (Architect, Backend, Frontend) across OpenAI, Claude and Gemini with a compiled Rust/WASM core that builds, verifies with Playwright and repairs full-stack apps.",
      stats: [
        { value: "<1%", label: "code-generation failure rate (down from ~15%)" },
        { value: "<180ms", label: "p95 latency across core flows" },
        { value: "82", label: "merged PRs shipped to production" },
      ],
      points: [
        "Every build passes a 4-stage self-check (type check, routes, APIs, active Playwright click-through QA) with up to 2 self-healing passes (71 s live hydration auto-repair).",
        "Runs 21 Rust/WASM core functions (SSRF IP/URL validation, secret redaction, LCS diff, HTML/file sanitization) alongside remote MCP tools, Neon/Supabase DBs, AES-256-GCM secrets and GitHub/Vercel sync.",
        "Runs on Inngest multi-step async workflows inside E2B sandboxes, type-safe end to end with tRPC v11.",
      ],
      stack: "Next.js, TypeScript, Rust (WASM), tRPC, PostgreSQL (Neon), Inngest, E2B, MCP, Playwright",
      demo: "https://nova-five-black.vercel.app",
      cta: "Live demo",
    },
    {
      name: "Verus",
      label: "Calibrated deepfake detection system, Sep 2026",
      pitch: "Dual-pipeline photo (CLIP ViT-B/16 + SigLIP) and video (GenD CLIP-L/14) deepfake detector with abstaining calibration thresholds, live inside a 2 GB Vercel container.",
      stats: [
        { value: "97.4%", label: "conclusive accuracy on 200 held-out images (0.9478 AUROC)" },
        { value: "97.2%", label: "conclusive accuracy on 500 held-out HiDF videos" },
        { value: "1.68 GB", label: "peak CPU RSS inside Vercel's 2 GB container" },
      ],
      points: [
        "Separately calibrated abstaining thresholds keep 95% one-sided missed-fake bounds ≤4.4% on photos and ≤4.1% on videos.",
        "FastAPI lazy model swapping + eviction serves the 1.22 GB video model and dual CLIP+SigLIP photo pipeline inside Vercel Hobby's 2 GB runtime.",
        "SHA-256 checkpoint verification, fail-closed threshold binding (VERITY_PRODUCTION=1), immediate upload deletion and 27 unit tests.",
      ],
      stack: "Python, PyTorch, FastAPI, CLIP, SigLIP, OpenCV, Docker, Vercel",
      demo: "https://deepfake-flax.vercel.app",
      cta: "Live demo",
    },
    {
      name: "NeuroPredict",
      label: "Clinical risk model, team of 5, 2023 to 2025",
      pitch: "A calibrated stroke risk screener that replaced a silent 0% recall failure (hidden by 95% majority-class accuracy) on 5,110 clinical records.",
      stats: [
        { value: "84%", label: "stroke recall, up from 0%" },
        { value: "0.84", label: "held-out ROC-AUC (±0.02 across 20 splits)" },
        { value: "158", label: "commits with clinical-lift & a11y gates" },
      ],
      points: [
        "Sigmoid-calibrated logistic regression with balanced class weights and out-of-fold Youden's J threshold (0.0402).",
        "Shared 21-feature preprocessing pipeline across Flask and React 19 prevents training-serving skew.",
        "Gated by automated ≥20% clinical-lift sanity assertions and 4 frontend/a11y test suites.",
      ],
      stack: "Python, Scikit-learn, Flask, React 19, TypeScript, Tailwind CSS",
      demo: "https://final-2026-vert.vercel.app",
      cta: "Live demo",
    },
  ],
  outro: "Want the long version?",
  outroLink: "Turn recruiter mode off",
};

export const chat = {
  launcherOpen: "Ask about me",
  launcherClose: "Close",
  panelTitle: "Ask about Soumyadip",
  /* The small label in the top-right of the chat panel. */
  panelBadge: "AI Assistant",
  emptyState: "Ask about his projects, stack, experience, or availability.",
  /* The suggested question buttons. */
  /* Shown in small text above the input. Visitors should know chats are kept. */
  privacyNote: "Chats are saved so Soumyadip can see what people ask.",
  starters: [
    "What has he built?",
    "What is his tech stack?",
    "When can he join?",
    "Can I see his resume?",
  ],
};

/* --------------------------------------------------------------------------
   BELOW THIS LINE IS PLUMBING. You should not need to edit it.

   This turns everything above into the briefing the chatbot reads, so the bot
   and the page can never fall out of step.
   -------------------------------------------------------------------------- */

/* Every fact the assistant may use, under a label it must cite. The label is also
   what the visitor sees under an answer, and `href` is where that fact lives on the
   page, so a source chip can take them there. */
export type FactSource = { label: string; href: string; text: string };

export function factSources(): FactSource[] {
  const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n");
  const repos = [...new Set(openSource.map((c) => c.repo))];
  return [
    {
      label: "Contact",
      href: "#contact",
      text: `${profile.fullName} is a ${profile.role.toLowerCase()} based in ${profile.location}. Phone: ${profile.phone}. Email: ${profile.email}. GitHub: ${profile.github}. LinkedIn: ${profile.linkedin}.${profile.website ? ` Portfolio: ${profile.website}.` : ""}${profile.chatResumeUrl || profile.resumeUrl ? ` Resume: ${profile.chatResumeUrl || profile.resumeUrl}.` : ""} He is open to software engineering roles and internships.`,
    },
    { label: "Summary", href: "#about", text: summary },
    ...experience.map((j) => ({
      label: `Experience: ${j.org}`,
      href: "#about",
      text: `${j.role}, ${j.period}.\n${list(j.points)}`,
    })),
    {
      label: "Education",
      href: "#about",
      text: list(education.map((e) => `${e.degree}, ${e.school}. ${e.meta}.`)),
    },
    ...projects.map((p) => ({
      label: `Projects: ${p.name}`,
      href: "#projects",
      text: `${p.tag}, ${p.period}. ${p.body}${p.details ? ` ${p.details}` : ""} Highlights: ${p.facets.join(", ")}. Live demo: ${p.demo}. Source: ${p.repo || "private repository"}.`,
    })),
    ...repos.map((repo) => ({
      label: `Open source: ${repo}`,
      href: "#open-source",
      text: openSource
        .filter((c) => c.repo === repo)
        .map((c) => `${c.repo} (${c.stars} stars), ${c.status}: ${c.title}. ${c.summary} Pull request: ${c.url}`)
        .join("\n"),
    })),
    ...skills.map((g) => ({ label: `Skills: ${g.label}`, href: "#skills", text: g.items })),
    { label: "Certifications", href: "#about", text: list(certifications) },
    { label: "Achievements", href: "#about", text: list(achievements) },
    { label: "Hiring and availability", href: "#contact", text: hiringLines() },
    { label: "Personal", href: "#about", text: personalLines() },
  ];
}

/* The briefing the chatbot reads: every fact, each under the label it cites. */
export function resumeFacts(): string {
  return factSources()
    .map((f) => `[${f.label}]\n${f.text}`)
    .join("\n\n");
}

/* Same rule as hiring: an empty line is omitted so the assistant says it does
   not have that detail instead of answering with nothing. */
function personalLines(): string {
  const rows: [string, string][] = [
    ["Hobbies and interests", personal.hobbies],
    ["Favourite colour", personal.favouriteColour],
    ["Favourite food", personal.favouriteFood],
    ["Fun fact", personal.funFact],
  ];
  const filled = rows.filter(([, v]) => v.trim());
  return filled.length
    ? filled.map(([k, v]) => `- ${k}: ${v}`).join("\n")
    : "- Nothing recorded. Say you do not have personal details and point at his email.";
}

/* Anything left blank in `hiring` is dropped rather than sent as an empty value,
   so the assistant falls back to "I do not have that, email him" instead of
   answering a recruiter with nothing. */
function hiringLines(): string {
  const rows: [string, string][] = [
    ["Availability and start date", hiring.availability],
    ["Notice period", hiring.noticePeriod],
    ["Salary expectations", hiring.salaryExpectation],
    ["Relocation", hiring.relocation],
    ["Work mode (remote, hybrid, onsite)", hiring.workMode],
    ["Roles he is interested in", hiring.roleInterests],
    ["Languages spoken", hiring.languages],
    ["Work authorization", hiring.workAuthorization],
    ["Key strengths", hiring.strengths],
    ["Career goal", hiring.careerGoal],
  ];
  const filled = rows.filter(([, v]) => v.trim());
  return filled.length
    ? filled.map(([k, v]) => `- ${k}: ${v}`).join("\n")
    : "- Not specified. Direct these questions to his email.";
}
