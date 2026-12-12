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
  { label: "Home", href: "#top" },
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
  facets: string[];
  demo: string;
  repo: string;
  image: string | null;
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
    body: "Paste any public GitHub repo on the home page and get a score, the top findings and one checked answer, with no account needed. 100% of file and line references are validated against the real repo before they become links, fixes open isolated ai-fix/* PRs with per-request single-repo tokens after running ESLint, TypeScript, Semgrep and Ruff in no-internet Vercel Sandboxes, and 343 unit + 160 cross-browser Playwright tests gate releases across 521 commits.",
    facets: ["100% checked refs", "343 unit + 160 E2E", "Zero direct pushes", "Next.js, tRPC, pgvector"],
    demo: "https://reposcribe.dev",
    /* Private repository: leave "" and the card shows no GitHub button. */
    repo: "",
    image: "/reposcribe.jpg",
    imageFocus: "top",
    fallbackTint: "sky",
  },
  {
    name: "Nova",
    tag: "AI-powered code generation platform",
    period: "Since Jan 2026",
    body: "Describe an app in plain words and a 3-stage multi-agent pipeline (Architect, Backend, Frontend) across OpenAI, Claude and Gemini writes it in an E2B sandbox and runs a 4-stage self-check — type check, routes, API routes and active Playwright click-through QA — with up to 2 automatic repairs (auto-repairing a live hydration error in 71 s). Ships full-stack apps with SSRF-hardened remote MCP tools, 1-click Neon/Supabase databases, AES-256-GCM encrypted secrets and two-way GitHub/Vercel sync across 77 merged PRs, cutting failures from ~15% to under 1% at p95 latency under 180 ms.",
    facets: ["<1% failure rate", "p95 < 180 ms", "Multi-agent + MCP", "77 merged PRs"],
    demo: "https://nova-five-black.vercel.app",
    repo: "https://github.com/Soumyadip2003-AI/Nova",
    image: "/nova.jpg",
    imageFocus: "left",
    fallbackTint: "sky",
  },
  {
    name: "Verus",
    tag: "Calibrated deepfake detection system",
    period: "Sep 2026",
    body: "Dual-detector deepfake screening for photos (CLIP ViT-B/16) and videos (GenD CLIP-L/14 + YuNet face detection across 8 sampled frames) with abstaining calibration thresholds (LIKELY REAL, LIKELY FAKE, INCONCLUSIVE). Validated on source-disjoint held-out splits at 97.2% conclusive accuracy on 500 HiDF videos (≤4.1% 95% error bound) and 95.0% accuracy / 0.9325 AUROC on 200 images, serving the 1.22 GB video checkpoint inside a 2 GB Vercel container via FastAPI lazy model swapping, SHA-256 checkpoint pinning and fail-closed threshold binding.",
    facets: ["97.2% video accuracy", "0.9325 image AUROC", "1.22 GB in 2 GB RAM", "PyTorch, FastAPI, CLIP"],
    demo: "https://deepfake-flax.vercel.app",
    repo: "https://github.com/Soumyadip2003-AI/verus-deepfake-detector",
    image: null,
    imageFocus: "center",
    fallbackTint: "aurora",
  },
  {
    name: "NeuroPredict",
    tag: "Calibrated clinical risk model, team of 5",
    period: "2023 to 2025",
    body: "A React 19 and Flask stroke risk screener over a sigmoid-calibrated logistic regression trained on 5,110 records. The model it replaced scored 95% majority-class accuracy while catching 0% of strokes. Balanced class weights and an out-of-fold Youden's J threshold (0.0402) took it to 0.84 ± 0.02 held-out ROC-AUC across 20 splits and 84% stroke recall, with 21 shared training/serving features gated by ≥20% clinical-lift checks and 4 frontend/a11y test suites across 158 commits.",
    facets: ["84% stroke recall", "0.84 ± 0.02 ROC-AUC", "21 shared features", "158 commits"],
    demo: "https://final-2026-vert.vercel.app",
    repo: "https://github.com/Soumyadip2003-AI/stroke-prediction-system-ai-ml",
    image: "/stroke.jpg",
    imageFocus: "center",
    fallbackTint: "aurora",
  },
  {
    name: "SortLab",
    tag: "Sorting algorithm visualizer",
    period: "Since 2024",
    body: "A real-time visualizer for 9 sorting algorithms (Bubble, Selection, Insertion, Merge, Quick, Heap, Shell, Counting, Radix) that streams every comparison and swap as a discrete step using JavaScript generator functions, so the animation stays non-blocking while the user controls array size and speed.",
    facets: ["9 algorithms", "Generator-driven", "Non-blocking", "Live stats panel"],
    demo: "https://sort-visualizer-1-gwic.onrender.com",
    repo: "https://github.com/Soumyadip2003-AI/Sort-Visualizer",
    image: "/sortlab.jpg",
    imageFocus: "left",
    fallbackTint: "night",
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
  { label: "Languages", items: "Python, Java, JavaScript, TypeScript, C++, C, SQL" },
  { label: "Front-end", items: "React, Next.js, HTML5, CSS3, Tailwind CSS" },
  { label: "Back-end and APIs", items: "Node.js, REST APIs, tRPC, Inngest, Flask, FastAPI, Django, OAuth/Clerk, Webhooks" },
  { label: "Databases", items: "PostgreSQL (SQL, pgvector, Neon, Supabase), MongoDB, Redis, SQLite, Prisma ORM" },
  { label: "Cloud and DevOps", items: "Docker, E2B Sandboxes, Vercel, AWS, Azure, Git, GitHub Actions (CI/CD), Linux" },
  {
    label: "AI and ML",
    items: "Multi-Agent Systems, MCP, LLMs (OpenAI, Claude, Gemini), RAG, PyTorch, CLIP, scikit-learn",
  },
  {
    label: "Fundamentals",
    items:
      "Data structures and algorithms, system design, OOP, DBMS, operating systems, networks, Playwright E2E, security (SSRF, AES-256-GCM)",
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
  "Built and shipped two live AI developer platforms (Nova, RepoScribe), cutting Nova's build failure rate from ~15% to under 1% at p95 latency under 180 ms across 77 merged PRs.",
  "Merged 3 bug-fix pull requests with regression tests into open-source developer tools totaling 400k+ GitHub stars.",
  "Achieved 97.2% conclusive accuracy on 500 held-out HiDF deepfake videos (0.9325 image AUROC) while serving a 1.22 GB GenD model inside a 2 GB Vercel container.",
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
  "Software engineer experienced across the full SDLC: designing component architectures, building full-stack TypeScript/Python web systems, multi-agent AI workflows, MCP/RAG pipelines and sandboxed code execution in Agile/Scrum teams. He integrates services via REST/tRPC APIs and raises quality through automated Playwright QA, code reviews and security hardening (SSRF, AES-256-GCM).";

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
  stack: "TypeScript, Python, Next.js, tRPC, PostgreSQL, LLM agents, Docker",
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
      pitch: "An AI code reviewer for GitHub repos, live at reposcribe.dev. Paste any public repo and get a score, the top findings and 100% source-checked answers, with no account needed.",
      stats: [
        { value: "160", label: "browser tests across Chromium & WebKit" },
        { value: "343", label: "unit tests before every release" },
        { value: "521", label: "commits behind automated QA & DB checks" },
      ],
      points: [
        "100% of file and line references are validated against the real repo before display; failed refs are struck out.",
        "Opens isolated ai-fix/* pull requests through a least-privilege GitHub App (per-request, single-repo tokens) after running ESLint, TypeScript, Semgrep and Ruff in no-internet Vercel Sandboxes.",
      ],
      stack: "Next.js 15, TypeScript, tRPC, PostgreSQL (pgvector, Neon), LangChain, GitHub App, Vercel Sandbox",
      demo: "https://reposcribe.dev",
      cta: "Try it, no sign-up",
    },
    {
      name: "Nova",
      label: "AI code generation platform, since Jan 2026",
      pitch: "A 3-stage multi-agent coding platform (Architect, Backend, Frontend) across OpenAI, Claude and Gemini that builds, verifies with Playwright and repairs full-stack apps before you see them.",
      stats: [
        { value: "<1%", label: "code-generation failure rate (down from ~15%)" },
        { value: "<180ms", label: "p95 latency across core flows" },
        { value: "77", label: "merged PRs shipped to production" },
      ],
      points: [
        "Every build passes a 4-stage self-check (type check, routes, APIs, active Playwright click-through QA) with up to 2 self-healing passes (71 s live hydration auto-repair).",
        "Supports SSRF-hardened remote MCP tools & skills, 1-click Neon/Supabase databases, AES-256-GCM encrypted secrets and two-way GitHub/Vercel sync.",
        "Runs on Inngest multi-step async workflows inside E2B sandboxes, type-safe end to end with tRPC v11.",
      ],
      stack: "Next.js, TypeScript, tRPC, PostgreSQL (Neon), Inngest, E2B, MCP, Playwright",
      demo: "https://nova-five-black.vercel.app",
      cta: "Live demo",
    },
    {
      name: "Verus",
      label: "Calibrated deepfake detection system, Sep 2026",
      pitch: "Dual-model photo (CLIP ViT-B/16) and video (GenD CLIP-L/14) deepfake detector with abstaining calibration thresholds, live inside a 2 GB Vercel container.",
      stats: [
        { value: "97.2%", label: "conclusive accuracy on 500 held-out HiDF videos" },
        { value: "0.9325", label: "AUROC on 200 held-out in-the-wild images" },
        { value: "2 GB", label: "RAM budget serving a 1.22 GB video checkpoint" },
      ],
      points: [
        "Separately calibrated abstaining thresholds keep 95% one-sided video error bounds ≤4.1% (4.13% missed fakes, 3.59% false alarms).",
        "FastAPI lazy model swapping + eviction serves both neural detectors cleanly inside Vercel Hobby's 2 GB runtime.",
        "SHA-256 checkpoint verification, fail-closed threshold binding (VERITY_PRODUCTION=1), immediate upload deletion and 4 pytest suites.",
      ],
      stack: "Python, PyTorch, FastAPI, CLIP (ViT-B/16, GenD-L/14), OpenCV, Docker, Vercel",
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
    {
      name: "SortLab",
      label: "Sorting algorithm visualizer, since 2024",
      pitch: "Watch 9 sorting algorithms work step by step, every comparison and swap, at the speed and size you choose.",
      stats: [
        { value: "9", label: "algorithms, Bubble to Radix" },
        { value: "1", label: "step drawn per comparison or swap" },
      ],
      points: [
        "JavaScript generator functions yield each comparison and swap as a discrete step.",
        "The animation never blocks the page while you change the array size and speed.",
        "A live stats panel counts the work as it happens.",
      ],
      stack: "JavaScript, generator functions",
      demo: "https://sort-visualizer-1-gwic.onrender.com",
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
      text: `${p.tag}, ${p.period}. ${p.body} Highlights: ${p.facets.join(", ")}. Live demo: ${p.demo}. Source: ${p.repo || "private repository"}.`,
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
