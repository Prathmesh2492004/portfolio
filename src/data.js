// ─────────────────────────────────────────────────────────────
//  All the text on the site lives in this file.
// ─────────────────────────────────────────────────────────────
export const NAME = 'Prathmesh Bhilegaonkar'
export const GITHUB = 'https://github.com/Prathmesh2492004'
export const LINKEDIN = 'https://www.linkedin.com/in/prathmesh-bhilegaonkar-297ba9233'
export const EMAIL = 'prathmeshbhilegaonkar@gmail.com'
export const RESUME = './Prathmesh_Bhilegaonkar_Resume.pdf'
export const LOCATION = 'Pune, India · open to relocation'

// Numbers in the hero. Only real, checkable ones.
export const proof = [
  { v: '94%', l: 'right file found on a 50-question retrieval eval (DevAssist)' },
  { v: '200+', l: 'tests gating every merge in GitHub Actions CI' },
  { v: '3', l: 'languages answered by a live RAG app (EN · मराठी · हिंदी)' },
  { v: '6', l: 'apps live online, plus an open-source PR in review' },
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
    ids: ['devassist', 'factorymind', 'truck', 'dukaan', 'maharaja'],
  },
  {
    key: 'ai', label: 'AI / ML',
    pitch: 'Retrieval and models I measure instead of eyeballing: hybrid vector + keyword search scored on an eval set, a CNN at 95% on MRI scans, and a career-recommendation model.',
    ids: ['devassist', 'factorymind', 'kisaan', 'career', 'brain', 'rocket'],
  },
  {
    key: 'fs', label: 'Full-Stack',
    pitch: 'React and Next.js frontends on FastAPI, Django and Express backends, deployed on Vercel and Render, built for people who are not developers.',
    ids: ['factorymind', 'kisaan', 'career', 'dukaan', 'truck', 'maharaja', 'abacus'],
  },
  {
    key: 'agentic', label: 'Agentic AI',
    pitch: 'LLM systems that take action: agents that diagnose machine faults and plan repairs for a human to approve, a GitHub App that reviews every pull-request commit, and a chat that rewrites queries and searches government sites when its documents run out.',
    ids: ['factorymind', 'devassist', 'kisaan'],
  },
]

// Three flagship projects, shown as case studies.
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
    id: 'factorymind',
    name: 'FactoryMind',
    kicker: 'IoT · Predictive maintenance with AI agents',
    oneLiner: 'Watches live machine sensors, spots a fault early, and has AI agents diagnose it and plan the repair. A human approves every work order.',
    shots: [
      { src: './work/factorymind-floor.jpg', caption: 'A bearing fault developing on Coolant Pump 1 (simulated). The monitor explains it in plain words: vibration is past the critical limit and temperature is rising.' },
      { src: './work/factorymind-incident.jpg', caption: 'The agents’ diagnosis with its evidence and sources, and a drafted work order with steps, parts and a technician. Nothing happens until a supervisor approves.' },
      { src: './work/factorymind-trace.jpg', caption: 'The agent trace: every tool call, its result, the time taken and the tokens used.' },
      { src: './work/factorymind-chat.jpg', caption: 'Ask the plant: a question about pump-1 answered from live status and incident data.' },
      { src: './work/factorymind-knowledge.jpg', caption: 'Hybrid search over equipment manuals and past incident reports, by meaning and by keyword.' },
    ],
    flow: ['Machine sensors', 'MQTT', 'FastAPI', 'TimescaleDB', 'Anomaly detectors', 'LangGraph agents', 'Human approval'],
    points: [
      'Six simulated machines stream readings every second over MQTT. The dashboard updates live over WebSocket.',
      'Explainable detectors compare each machine with its own normal range, and say in plain words what is wrong.',
      'LangGraph agents search the equipment manuals, submit a diagnosis with evidence, check parts and technicians, then pause for a supervisor.',
      'Found and fixed a false alarm on the live site: baselines were mixing readings from before and after a restart. 11 false alarms in 240 simulated restarts became 0.',
    ],
    metrics: [
      { v: '6 of 6', l: 'real bearing faults found (CWRU dataset)' },
      { v: '0', l: 'false alarms on its held-out healthy data' },
      { v: '5', l: 'fault types to simulate' },
    ],
    stack: ['Python', 'FastAPI', 'LangGraph', 'MQTT', 'TimescaleDB', 'pgvector', 'Next.js', 'TypeScript', 'Groq (gpt-oss-120b)', 'Docker', 'GitHub Actions'],
    links: [
      { label: 'Live app', href: 'https://factorymind-eosin.vercel.app', primary: true, live: true },
      { label: 'Code', href: 'https://github.com/Prathmesh2492004/factorymind' },
    ],
  },
  {
    id: 'kisaan',
    name: 'KisaanSathi',
    kicker: 'Multilingual RAG for farmers',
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
      { label: 'Live app', href: 'https://kisaansathi-two.vercel.app', primary: true, live: true },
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
    desc: 'Career guidance for Class 10 and 12 students. Marks, a 20-question aptitude test and an interest inventory become the top three of 11 careers, with why each fits and the stream, degrees and entrance exams to aim for.',
    detail: 'Picked logistic regression over a decision tree and a random forest by cross-validation: 87% top-1 and 99% top-3 on held-out data (synthetic profiles, documented). Hashed passwords, token auth, pytest suite.',
    image: './work/careersage-card.jpg',
    shots: [
      { src: './work/careersage-result.jpg', caption: 'Result: best match with fit score, model confidence, reasons and next steps, then two alternatives and the student’s profile.' },
      { src: './work/careersage-test.jpg', caption: 'The aptitude test: 20 questions across logical, numerical, verbal and spatial reasoning, scored on the server.' },
      { src: './work/careersage-home.jpg', caption: 'Dashboard with saved results and how the model works.' },
    ],
    stack: ['Python', 'scikit-learn', 'Flask', 'React', 'Vite', 'Vercel'],
    links: [
      { label: 'Live app', href: 'https://careersage-ai.vercel.app', primary: true, live: true },
      { label: 'Code', href: 'https://github.com/Prathmesh2492004/CareerSageAI' },
    ],
  },
  {
    id: 'brain',
    name: 'Brain Tumor Detection',
    tag: 'Deep learning · Team project',
    desc: 'Fine-tuned VGG16 that classifies MRI scans as glioma, meningioma, pituitary tumour or no tumour, with per-class probabilities and a Grad-CAM heatmap of the region behind each prediction.',
    detail: '95% accuracy on the 1,311-scan test set. The network runs in plain numpy (exported weights, hand-derived Grad-CAM gradient), matching Keras exactly and small enough for a serverless function.',
    image: './work/brain-card.jpg',
    shots: [
      { src: './work/brain-glioma.jpg', caption: 'Glioma test scan: prediction, all-class probabilities and the Grad-CAM heatmap.' },
      { src: './work/brain-pituitary.jpg', caption: 'Pituitary tumour test scan.' },
      { src: './work/brain-notumor.jpg', caption: 'A scan with no tumour.' },
    ],
    stack: ['Keras', 'VGG16', 'NumPy', 'Flask', 'Grad-CAM', 'Vercel'],
    links: [
      { label: 'Live app', href: 'https://prathmesh-brain-tumor.vercel.app', primary: true, live: true },
      { label: 'Code', href: 'https://github.com/Prathmesh2492004/Brain-Tumor-Detection' },
    ],
  },
  {
    id: 'rocket',
    name: 'Rocket Landing',
    tag: 'Reinforcement learning · Simulation',
    desc: 'A small neural network that lands a simulated rocket in wind, live in your browser. Push it, tip it or change the wind mid-flight and watch it recover.',
    detail: 'PPO and backpropagation written from scratch in NumPy. Lands 97% of 2,000 unseen starts on about 20% less fuel than my tuned classical controller, which lands 99.9%. A new sensor and windier training cut strong-wind failures by 75%.',
    image: './work/rocket-card.jpg',
    shots: [
      { src: './work/rocket-descent.jpg', caption: 'Steering back to the pad in a gusty crosswind. The panel shows the network’s live values: 13 inputs, and its choice of throttle and engine angle.' },
      { src: './work/rocket-touchdown.jpg', caption: 'Ten metres up, slowing down with the legs out. The network is not told the wind speed; it only feels the air pushing on its side.' },
      { src: './work/rocket-landed.jpg', caption: 'Landed at 0.9 m/s, 4.9 m from the centre of the pad.' },
    ],
    stack: ['Python', 'NumPy', 'PPO', 'JavaScript', 'Canvas', 'GitHub Pages'],
    links: [
      { label: 'Live app', href: 'https://prathmesh2492004.github.io/rocket-landing/', primary: true, live: true },
      { label: 'Code', href: 'https://github.com/Prathmesh2492004/rocket-landing' },
    ],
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
    image: './work/maharaja-berths.jpg',
    shots: [
      { src: './work/maharaja-berths.jpg', caption: 'Coach plan with entry and driver marked. Gold berths are selected, pink ones are ladies-only, and chosen berths are held for 10 minutes during payment.' },
      { src: './work/maharaja-offer.jpg', caption: 'Passenger details with saved passengers. A berth beside a female passenger only accepts a female passenger; offer code LAUNCH15 takes 15% off.' },
      { src: './work/maharaja-ticket.jpg', caption: 'Booking confirmed: the e-ticket with reference, berths, passengers and the fare paid, ready to print or save as PDF.' },
      { src: './work/maharaja-refund.jpg', caption: 'Cancelling from My bookings. The refund under the cancellation policy is shown before the customer confirms.' },
      { src: './work/maharaja-admin.jpg', caption: 'Admin dashboard: revenue, bookings, berths sold, revenue by route and the latest bookings.' },
    ],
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
      { label: 'Live app', href: 'https://prathmesh2492004.github.io/abacus-practice-studio/', primary: true, live: true },
      { label: 'Code', href: 'https://github.com/Prathmesh2492004/abacus-practice-studio' },
    ],
  },
]

export const experience = [
  {
    role: 'Software Developer Intern',
    org: 'Nova IoT System',
    when: 'Aug 2026 – Dec 2026',
    where: 'Pune',
    points: [
      'Developed applications that turn live IoT sensor data into clear, actionable results for end users.',
      'Built React.js dashboards and visualizations for real-time device data.',
      'Worked with hardware teams to connect device data feeds into the application layer.',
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
