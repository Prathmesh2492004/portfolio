// ─────────────────────────────────────────────────────────────
//  All the text on the site lives in this file.
// ─────────────────────────────────────────────────────────────
export const NAME = 'Prathmesh Bhilegaonkar'
export const GITHUB = 'https://github.com/Prathmesh2492004'
export const LINKEDIN = 'https://www.linkedin.com/in/prathmesh-bhilegaonkar-297ba923'
export const EMAIL = 'prathmeshbhilegaonkar@gmail.com'
export const RESUME = './Prathmesh_Bhilegaonkar_Resume.pdf'
export const LOCATION = 'Pune, India · open to relocation'

// Numbers in the hero. Only real, checkable ones.
export const proof = [
  { v: '94%', l: 'right file found on a 50-question retrieval eval (DevAssist)' },
  { v: '200+', l: 'tests gating every merge in GitHub Actions CI' },
  { v: '3', l: 'languages answered by a live RAG app (EN · मराठी · हिंदी)' },
  { v: '2', l: 'apps live in production, plus an open-source PR in review' },
]

// The role switcher in the hero. `ids` are the projects it highlights.
export const roles = [
  {
    key: 'all', label: 'Everything',
    pitch: 'I build software end to end: the model or algorithm, the API around it, the interface people use, and the tests and CI that keep it working.',
    ids: null,
  },
  {
    key: 'sde', label: 'SDE',
    pitch: 'Tested, typed services: background workers, transactional writes, infrastructure as code, and CI that blocks a merge when quality drops.',
    ids: ['devassist', 'truck', 'dukaan', 'maharaja'],
  },
  {
    key: 'ai', label: 'AI / ML',
    pitch: 'Retrieval and models I measure instead of eyeballing: hybrid vector + keyword search scored on an eval set, and a CNN at 92% on MRI scans, and a career-recommendation model.',
    ids: ['devassist', 'kisaan', 'career', 'brain'],
  },
  {
    key: 'fs', label: 'Full-Stack',
    pitch: 'React and Next.js frontends on FastAPI, Django and Express backends, deployed on Vercel and Render, built for people who are not developers.',
    ids: ['kisaan', 'career', 'dukaan', 'truck', 'maharaja', 'abacus'],
  },
  {
    key: 'agentic', label: 'Agentic AI',
    pitch: 'LLM systems that act on their own: a GitHub App that reviews every pull-request commit and comments on the lines, and a chat that rewrites queries and searches government sites when its documents run out.',
    ids: ['devassist', 'kisaan'],
  },
]

// Two flagship projects, shown as case studies.
export const featured = [
  {
    id: 'devassist',
    name: 'DevAssist',
    kicker: 'Flagship · AI code assistant + PR reviewer',
    oneLiner: 'Ask questions about any codebase and get answers that cite the exact files and lines. Every pull request gets reviewed automatically.',
    shots: [
      { src: './work/devassist-qa.jpg', caption: 'Ask a question about a repo (here pallets/flask). Every claim cites a file and line range; clicking a citation opens the exact code.' },
      { src: './work/devassist-review-app.jpg', caption: 'A pull-request review in the DevAssist app: summary, bug and risk counts, and each finding pinned to the changed line.' },
      { src: './work/devassist-github.jpg', caption: 'The same review posted automatically on GitHub by the DevAssist GitHub App, with no one clicking anything.' },
      { src: './work/devassist-eval.jpg', caption: 'The metrics page: scores on the 50-question test set (94% right file, 78% correct answers) and review stats.' },
      { src: './work/devassist-dashboard.jpg', caption: 'Dashboard: add any public GitHub repo and watch it get indexed. pallets/flask is 204 files and 1,255 chunks.' },
    ],
    flow: ['GitHub webhook', 'FastAPI', 'Celery + Redis', 'tree-sitter chunks', 'pgvector + keyword search', 'LLM', 'Line comments on the PR'],
    points: [
      'Parses repositories with tree-sitter and runs hybrid vector + keyword search in PostgreSQL/pgvector, so answers point to real code.',
      'A GitHub App reviews every new commit on a PR with bug and security rules plus a model, then comments on the exact lines.',
      'Indexing and reviews run in Celery workers; GitHub sign-in, per-user rate limits and a metrics page for latency, tokens and cost.',
      'Full AWS setup in Terraform (VPC, EC2, private RDS, HTTPS load balancer, OIDC deploys), validated and planned in CI.',
    ],
    metrics: [
      { v: '94%', l: 'right file found, 50-question eval' },
      { v: '78%', l: 'answers correct, local 3B model' },
      { v: '200+', l: 'tests in CI' },
    ],
    stack: ['Python', 'FastAPI', 'Next.js 15', 'TypeScript', 'PostgreSQL + pgvector', 'Celery', 'Redis', 'Ollama', 'Docker', 'Terraform', 'GitHub Actions'],
    links: [
      { label: 'Code', href: 'https://github.com/Prathmesh2492004/devassist' },
      { label: 'See it review a PR', href: 'https://github.com/Prathmesh2492004/devassist-playground/pull/1' },
    ],
  },
  {
    id: 'kisaan',
    name: 'KisaanSathi',
    kicker: 'Live · Multilingual RAG for farmers',
    oneLiner: 'Tells Indian farmers which government schemes they actually qualify for, and answers their questions in English, Marathi or Hindi with sources.',
    shots: [
      { src: './work/kisaan-ask.jpg', caption: 'Ask Sahayak answering in Marathi: how to claim crop insurance after a drought, step by step. Every answer ends with the scheme documents it was built from.' },
      { src: './work/kisaan-eligible.jpg', caption: 'Eligibility results for a 2.5-acre farmer in Maharashtra: 6 of 12 schemes, each with its benefit and the documents to bring.' },
      { src: './work/kisaan-not-eligible.jpg', caption: 'Every “not eligible” comes with the exact reason, decided by the rule engine rather than the LLM.' },
      { src: './work/kisaan-form.jpg', caption: 'A short 4-step form based on the 7/12 land record. Nothing the farmer enters is stored.' },
      { src: './work/kisaan-home.jpg', caption: 'The live home page at kisaansathi-two.vercel.app.' },
    ],
    flow: ['Question + chat history', 'Query rewrite', 'ChromaDB + BM25', 'Grounded answer', 'Number check', 'gov.in search if needed'],
    points: [
      'Eligibility for 12 central and state schemes is decided by a rule engine, not the LLM, so every yes or no comes with the exact reason.',
      'RAG over 21 scheme documents: follow-ups are rewritten into standalone queries, answers cite their sources and numbers are checked.',
      'When the documents do not have the answer (this year’s MSP, the latest instalment), it searches Indian government sites and links them.',
      'FastAPI on Render, React on Vercel; embeddings moved to ONNX MiniLM so the API fits a 512 MB free instance.',
    ],
    metrics: [
      { v: '12', l: 'schemes checked by rules' },
      { v: '21', l: 'documents indexed' },
      { v: '3', l: 'languages' },
    ],
    stack: ['Python', 'FastAPI', 'React + Vite', 'ChromaDB', 'BM25', 'Groq (gpt-oss-120b)', 'Render', 'Vercel'],
    links: [
      { label: 'Live app', href: 'https://kisaansathi-two.vercel.app', primary: true },
      { label: 'Code', href: 'https://github.com/Prathmesh2492004/KisaanSathi' },
    ],
  },
]

// The rest of the work, as cards.
export const projects = [
  {
    id: 'career',
    name: 'CareerSage AI',
    tag: 'ML · Full-stack · Team project',
    desc: 'Career guidance for Class 10 and 12 students: they enter their marks and take an aptitude test, and a trained model recommends a career path.',
    detail: 'Random Forest classifier trained on a custom dataset, served from Flask REST endpoints (register, login, predict) to a React frontend.',
    flow: ['Marks + aptitude MCQs', 'Flask API', 'Random Forest', 'Career path'],
    stack: ['Python', 'scikit-learn', 'Flask', 'React', 'SQLite'],
    links: [{ label: 'Code', href: 'https://github.com/Prathmesh2492004/CareerSageAI' }],
  },
  {
    id: 'brain',
    name: 'Brain Tumor Detection',
    tag: 'Deep learning · Team project',
    desc: 'CNN that classifies MRI scans as glioma, meningioma, pituitary or no tumor, served through a Flask app.',
    detail: '92% accuracy across four classes, with OpenCV preprocessing and augmentation.',
    flow: ['MRI scan', 'OpenCV preprocessing', 'CNN', '4 classes'],
    stack: ['TensorFlow / Keras', 'OpenCV', 'Flask'],
    links: [{ label: 'Code', href: 'https://github.com/Prathmesh2492004/Brain-Tumor-Detection' }],
  },
  {
    id: 'dukaan',
    name: 'DukaanDost',
    tag: 'Full-stack · Retail',
    desc: 'Billing, stock and credit (khata) for small grocery shops. Barcode scanning by USB gun or camera, GST invoices, and daily jobs that draft purchase orders from how fast items sell.',
    detail: 'Row locking inside DB transactions so two counters can’t sell the last packet twice; catch-up scheduling for shop PCs that get switched off.',
    image: './work/dukaandost-pos.png',
    stack: ['React', 'Tailwind', 'Node.js', 'Express', 'MySQL', 'JWT'],
    links: [{ label: 'Code', href: 'https://github.com/Prathmesh2492004/DukaanDost' }],
  },
  {
    id: 'truck',
    name: 'Weather-Aware Truck Routing',
    tag: 'Full-stack · Geo',
    desc: 'Compares up to three truck routes by the forecast weather at the hour the truck will reach each checkpoint, weighs the load, and recommends the safest.',
    detail: 'ETAs include hours-of-service breaks; points snap to a grid so overlapping routes share lookups and stay inside a free API’s rate limit.',
    image: './work/truck-routing.jpg',
    stack: ['React', 'Django', 'Leaflet', 'OSRM', 'Open-Meteo'],
    links: [{ label: 'Code', href: 'https://github.com/Prathmesh2492004/weather-aware-truck-routing' }],
  },
  {
    id: 'maharaja',
    name: 'Bus Booking Platform',
    tag: 'Full-stack · Payments',
    desc: 'Booking engine for a sleeper-coach operator: live 36-berth seat map with 10-minute holds, offer codes, e-tickets, cancellations with refund rules, and an admin panel.',
    detail: 'Razorpay orders created server-side and every payment signature checked with HMAC-SHA256; 18 end-to-end API tests.',
    image: './work/maharaja-berths.png',
    stack: ['Node.js', 'Express', 'SQLite', 'Razorpay', 'JavaScript'],
    links: [],
    note: 'Private repo',
  },
  {
    id: 'abacus',
    name: 'Abacus Practice Studio',
    tag: 'Frontend · Live',
    desc: 'Practice app for abacus students: 11 modes, timed mock exams for levels 1 to 10, a virtual soroban and printable worksheets.',
    detail: 'Formula sums are generated by simulating bead moves; listening sums take spoken answers. No dependencies, works offline.',
    image: './work/abacus.png',
    stack: ['JavaScript', 'HTML', 'CSS', 'Web Speech API'],
    links: [
      { label: 'Live app', href: 'https://prathmesh2492004.github.io/abacus-practice-studio/', primary: true },
      { label: 'Code', href: 'https://github.com/Prathmesh2492004/abacus-practice-studio' },
    ],
  },
]

export const experience = [
  {
    role: 'Software Developer Intern',
    org: 'Nova IoT System',
    when: 'Aug 2026 – Present',
    where: 'Pune',
    points: [
      'Building applications that turn live IoT sensor data into clear, actionable results for end users.',
      'Building React.js dashboards and visualizations for real-time device data.',
      'Working with hardware teams to connect device data feeds into the application layer.',
    ],
  },
  {
    role: 'Front-end Developer Intern',
    org: 'ITM Department, MIT ADT University',
    when: 'Jan 2026 – May 2026',
    where: 'Pune',
    points: [
      'Developed and maintained the department’s React.js web application under the ITM Department Head.',
      'Built forms, dashboards and authentication UI connected to backend APIs.',
    ],
  },
]

export const openSource = [
  {
    repo: 'bayesflow-org/bayesflow',
    title: 'Add H5Dataset for loading simulations from a single .h5 file',
    status: 'In review',
    href: 'https://github.com/bayesflow-org/bayesflow/pull/853',
    desc: 'A dataset class for the simulation-based-inference library, so training data can stream from one HDF5 file. Closes issue #605.',
  },
]

export const skills = [
  { label: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'SQL'] },
  { label: 'AI / ML', items: ['RAG', 'Embeddings', 'Hybrid search', 'LLM evals', 'Ollama', 'Groq', 'PyTorch', 'Hugging Face Transformers', 'TensorFlow / Keras', 'scikit-learn', 'OpenCV'] },
  { label: 'Backend', items: ['FastAPI', 'Django', 'Flask', 'Node.js', 'Express', 'Celery', 'Redis', 'REST APIs', 'Webhooks'] },
  { label: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'HTML', 'CSS'] },
  { label: 'Data & infra', items: ['PostgreSQL', 'pgvector', 'ChromaDB', 'MySQL', 'MongoDB', 'Docker', 'Terraform', 'AWS', 'GitHub Actions', 'pytest'] },
]

export const education = [
  { title: 'B.Tech, Computer Science Engineering', school: 'MIT ADT University, Pune', year: '2026' },
  { title: 'Diploma, Information Technology', school: 'Pimpri Chinchwad Polytechnic, Pune', year: '2023' },
]

export const certifications = [
  'Python for Data Science & Machine Learning (Udemy)',
  'Data Science (Udemy)',
  'MySQL for Data Analytics and BI (Udemy)',
]
