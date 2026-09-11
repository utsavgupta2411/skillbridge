import type { Career, EmergingSkill, FutureTrendDataPoint, SkillLevel } from '../types/career';

export const CAREERS: Career[] = [
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    icon: 'BrainCircuit',
    shortDescription: 'Build predictive models, statistical algorithms, and data-driven intelligent systems.',
    fullDescription: 'Data Scientists blend domain expertise, statistical mathematics, and machine learning to uncover insights from massive enterprise datasets.',
    totalSkillsCount: 12,
    biggestOpportunityInsight: 'Generative AI and Cloud Computing have high industry demand but are currently among your weakest skills.',
    careerOutlook: 'Explosive growth driven by generative analytics, LLM fine-tuning, and enterprise predictive automation.',
    emergingSkillsToWatch: [
      { name: 'Generative AI & RAG', relevance: 'Crucial for modern reasoning engines', description: 'Integrating LLMs with enterprise knowledge bases' },
      { name: 'MLOps & CI/CD', relevance: 'High production demand', description: 'Deploying, monitoring, and maintaining production models' },
      { name: 'AI Agents', relevance: 'Emerging paradigm', description: 'Autonomous agentic workflows and tool-calling architectures' },
      { name: 'Data Engineering (dbt)', relevance: 'Essential foundation', description: 'Modern analytics data modeling and pipeline reliability' }
    ],
    skills: [
      { id: 'ds-python', name: 'Python', category: 'Programming', industryRequired: 90, industryDemand: 'Very High', defaultUserLevel: 'advanced', description: 'Core programming language for data structures, libraries, and scripting' },
      { id: 'ds-sql', name: 'SQL', category: 'Data Analysis', industryRequired: 85, industryDemand: 'High', defaultUserLevel: 'intermediate', description: 'Relational database querying, aggregation, and data retrieval' },
      { id: 'ds-ml', name: 'Machine Learning', category: 'Modeling', industryRequired: 90, industryDemand: 'Very High', defaultUserLevel: 'intermediate', description: 'Supervised, unsupervised, and ensemble learning algorithms' },
      { id: 'ds-genai', name: 'Generative AI', category: 'Emerging AI', industryRequired: 80, industryDemand: 'Very High', defaultUserLevel: 'beginner', description: 'Transformer models, prompt engineering, and embeddings' },
      { id: 'ds-cloud', name: 'Cloud Computing', category: 'Infrastructure', industryRequired: 75, industryDemand: 'High', defaultUserLevel: 'beginner', description: 'GCP, AWS, or Azure for distributed compute and big data storage' },
      { id: 'ds-mlops', name: 'MLOps', category: 'Deployment', industryRequired: 75, industryDemand: 'High', defaultUserLevel: 'none', description: 'Model registry, artifact versioning, and continuous delivery' },
      { id: 'ds-stats', name: 'Statistics & Probability', category: 'Mathematics', industryRequired: 85, industryDemand: 'High', defaultUserLevel: 'intermediate', description: 'Hypothesis testing, A/B experimentation, and Bayesian inference' },
      { id: 'ds-deeplearning', name: 'Deep Learning', category: 'Modeling', industryRequired: 80, industryDemand: 'High', defaultUserLevel: 'beginner', description: 'Neural networks, PyTorch/TensorFlow, and computer vision / NLP' }
    ]
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    icon: 'BarChart3',
    shortDescription: 'Transform raw data into actionable dashboards, KPIs, and strategic business intelligence.',
    fullDescription: 'Data Analysts bridge the gap between technical datasets and executive decision-making using SQL, BI tools, and storytelling.',
    totalSkillsCount: 10,
    biggestOpportunityInsight: 'Advanced SQL window functions and modern BI analytics automation have high demand but need your immediate focus.',
    careerOutlook: 'Steady enterprise demand shifting toward real-time telemetry, automated semantic layers, and predictive dashboards.',
    emergingSkillsToWatch: [
      { name: 'AI-Powered BI Copilots', relevance: 'Productivity multiplier', description: 'Using natural language queries to draft reports instantly' },
      { name: 'Dataform / dbt', relevance: 'High industry adoption', description: 'Version-controlled transformation workflows' },
      { name: 'Python for Automation', relevance: 'High competitive edge', description: 'Scripting end-to-end data cleansing and ETL tasks' }
    ],
    skills: [
      { id: 'da-sql', name: 'SQL', category: 'Data Querying', industryRequired: 95, industryDemand: 'Very High', defaultUserLevel: 'intermediate', description: 'Complex joins, subqueries, and window functions' },
      { id: 'da-bi', name: 'Power BI / Tableau', category: 'Visualization', industryRequired: 90, industryDemand: 'Very High', defaultUserLevel: 'intermediate', description: 'Interactive dashboard creation, DAX, and executive visual storytelling' },
      { id: 'da-excel', name: 'Advanced Excel', category: 'Spreadsheets', industryRequired: 85, industryDemand: 'High', defaultUserLevel: 'advanced', description: 'Pivot tables, power query, and financial modeling' },
      { id: 'da-python', name: 'Python for Analytics', category: 'Programming', industryRequired: 75, industryDemand: 'High', defaultUserLevel: 'beginner', description: 'Pandas, NumPy, and automated data wrangling' },
      { id: 'da-stats', name: 'Business Statistics', category: 'Analytics', industryRequired: 80, industryDemand: 'High', defaultUserLevel: 'intermediate', description: 'Trend analysis, correlation, and variance benchmarking' },
      { id: 'da-storytelling', name: 'Data Storytelling', category: 'Communication', industryRequired: 85, industryDemand: 'High', defaultUserLevel: 'intermediate', description: 'Synthesizing metrics into clear business recommendations' }
    ]
  },
  {
    id: 'aiml-engineer',
    title: 'AI/ML Engineer',
    icon: 'Bot',
    shortDescription: 'Design, optimize, and deploy scalable AI architectures and foundation model applications.',
    fullDescription: 'AI/ML Engineers turn cutting-edge research algorithms into robust, production-grade microservices serving millions of inferences.',
    totalSkillsCount: 14,
    biggestOpportunityInsight: 'Autonomous AI Agents and Model Quantization are rising aggressively in industry job descriptions.',
    careerOutlook: 'Highest-demand tech sector in 2025-2028 with massive investments in LLM operations and edge inferencing.',
    emergingSkillsToWatch: [
      { name: 'Autonomous Agent Frameworks', relevance: 'Massive industry trend', description: 'LangChain, AutoGen, and tool-augmented reasoning' },
      { name: 'Model Optimization & vLLM', relevance: 'Cost & latency critical', description: 'LoRA, quantization, speculative decoding, and high-throughput serving' },
      { name: 'Vector Databases', relevance: 'Standard AI stack', description: 'Pinecone, Chroma, Milvus, and hybrid search embeddings' }
    ],
    skills: [
      { id: 'ai-python', name: 'Python & Systems', category: 'Programming', industryRequired: 95, industryDemand: 'Very High', defaultUserLevel: 'advanced', description: 'Asynchronous concurrency, typing, and performant data handling' },
      { id: 'ai-deeplearning', name: 'PyTorch / TensorFlow', category: 'Core AI', industryRequired: 90, industryDemand: 'Very High', defaultUserLevel: 'intermediate', description: 'Model architecture design, training pipelines, and loss optimization' },
      { id: 'ai-genai', name: 'Generative AI & LLMs', category: 'Emerging AI', industryRequired: 90, industryDemand: 'Very High', defaultUserLevel: 'beginner', description: 'Prompt engineering, tokenization, fine-tuning, and RAG architectures' },
      { id: 'ai-mlops', name: 'MLOps & Deployment', category: 'Infrastructure', industryRequired: 85, industryDemand: 'Very High', defaultUserLevel: 'none', description: 'Docker, Kubernetes, Triton inference server, and model CI/CD' },
      { id: 'ai-agents', name: 'AI Agents & Orchestration', category: 'Emerging AI', industryRequired: 80, industryDemand: 'Very High', defaultUserLevel: 'none', description: 'Multi-agent coordination, goal decomposition, and function calling' },
      { id: 'ai-cloud', name: 'GPU Cloud Compute', category: 'Cloud', industryRequired: 80, industryDemand: 'High', defaultUserLevel: 'beginner', description: 'Distributed training across multi-node GPU clusters (CUDA, NCCL)' }
    ]
  },
  {
    id: 'software-developer',
    title: 'Software Developer',
    icon: 'Code2',
    shortDescription: 'Engineer resilient full-stack applications, scalable APIs, and clean software architectures.',
    fullDescription: 'Software Developers design, build, test, and maintain enterprise software solutions using modern frameworks and engineering best practices.',
    totalSkillsCount: 12,
    biggestOpportunityInsight: 'Cloud-native microservices and AI-assisted development tools represent your highest value growth areas.',
    careerOutlook: 'Core industry backbone evolving rapidly into AI-augmented engineering, cloud-native systems, and serverless architectures.',
    emergingSkillsToWatch: [
      { name: 'AI Code Generation & MCP', relevance: 'Developer productivity', description: 'Leveraging AI agents and Model Context Protocol for automated tool integrations' },
      { name: 'Rust for High Performance', relevance: 'Fastest growing systems language', description: 'Memory-safe systems programming and WASM modules' },
      { name: 'Event-Driven Architectures', relevance: 'Enterprise resilience', description: 'Kafka, RabbitMQ, and serverless reactive messaging' }
    ],
    skills: [
      { id: 'sd-lang', name: 'TypeScript / JavaScript', category: 'Programming', industryRequired: 90, industryDemand: 'Very High', defaultUserLevel: 'advanced', description: 'Modern ECMAScript, static typing, and asynchronous paradigms' },
      { id: 'sd-dsa', name: 'Data Structures & Algorithms', category: 'Fundamentals', industryRequired: 85, industryDemand: 'High', defaultUserLevel: 'intermediate', description: 'Time/space complexity, graphs, trees, and algorithmic design' },
      { id: 'sd-backend', name: 'REST & GraphQL APIs', category: 'Backend', industryRequired: 85, industryDemand: 'High', defaultUserLevel: 'intermediate', description: 'Microservices, rate limiting, authentication, and database ORMs' },
      { id: 'sd-cloud', name: 'Cloud & Docker', category: 'DevOps', industryRequired: 80, industryDemand: 'High', defaultUserLevel: 'beginner', description: 'Containerization, environment isolation, and basic CI/CD pipelines' },
      { id: 'sd-db', name: 'Databases (SQL & NoSQL)', category: 'Data', industryRequired: 85, industryDemand: 'High', defaultUserLevel: 'intermediate', description: 'PostgreSQL, MongoDB, indexing, caching with Redis' },
      { id: 'sd-testing', name: 'Automated Testing & CI/CD', category: 'Quality', industryRequired: 75, industryDemand: 'High', defaultUserLevel: 'beginner', description: 'Unit testing, integration testing, and GitHub Actions pipelines' }
    ]
  },
  {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst',
    icon: 'ShieldAlert',
    shortDescription: 'Protect organizational networks, detect cyber threats, and implement defensive security postures.',
    fullDescription: 'Cybersecurity Analysts monitor, audit, and defend digital infrastructure against vulnerabilities, ransomware, and sophisticated threat actors.',
    totalSkillsCount: 11,
    biggestOpportunityInsight: 'Cloud Security Architecture and AI-driven Threat Detection are critical industry demands with severe talent shortages.',
    careerOutlook: 'Massive global demand with continuous shortage of qualified defenders in cloud environments and AI infrastructure.',
    emergingSkillsToWatch: [
      { name: 'AI Security & Prompt Defense', relevance: 'Urgent new risk vector', description: 'Defending against LLM injection, jailbreaking, and data poisoning' },
      { name: 'Zero Trust Network Architecture', relevance: 'Mandatory standard', description: 'Identity-driven perimeter-less microsegmentation' },
      { name: 'Cloud Security Posture (CSPM)', relevance: 'Rapid cloud transition', description: 'Securing multi-cloud IAM, S3 policies, and Kubernetes clusters' }
    ],
    skills: [
      { id: 'cs-networking', name: 'Network Security & TCP/IP', category: 'Infrastructure', industryRequired: 90, industryDemand: 'Very High', defaultUserLevel: 'intermediate', description: 'Firewalls, VPNs, packet inspection with Wireshark, DNS security' },
      { id: 'cs-siem', name: 'SIEM & Log Monitoring', category: 'Detection', industryRequired: 85, industryDemand: 'High', defaultUserLevel: 'intermediate', description: 'Splunk, Sentinel, incident alerting, and anomaly tracking' },
      { id: 'cs-vuln', name: 'Vulnerability Assessment', category: 'Audit', industryRequired: 85, industryDemand: 'High', defaultUserLevel: 'beginner', description: 'Nessus, OWASP Top 10, penetration testing, and patch management' },
      { id: 'cs-cloud', name: 'Cloud Security', category: 'Cloud', industryRequired: 85, industryDemand: 'Very High', defaultUserLevel: 'none', description: 'AWS IAM policies, GCP KMS, container security, and S3 posture' },
      { id: 'cs-threat', name: 'Threat Intelligence', category: 'Intelligence', industryRequired: 80, industryDemand: 'High', defaultUserLevel: 'beginner', description: 'MITRE ATT&CK framework, IOC attribution, and malware forensics' },
      { id: 'cs-crypto', name: 'Cryptography & Auth', category: 'Foundations', industryRequired: 75, industryDemand: 'High', defaultUserLevel: 'intermediate', description: 'PKI, TLS, OAuth 2.0, SAML, and symmetric/asymmetric encryption' }
    ]
  },
  {
    id: 'cloud-engineer',
    title: 'Cloud Engineer',
    icon: 'Cloud',
    shortDescription: 'Architect, automate, and manage scalable cloud infrastructure, pipelines, and serverless clusters.',
    fullDescription: 'Cloud Engineers build reliable, cost-efficient, and secure cloud environments using Infrastructure as Code (IaC) and automation.',
    totalSkillsCount: 11,
    biggestOpportunityInsight: 'Kubernetes orchestration and Infrastructure-as-Code (Terraform) have high industry demand but need your focused upskilling.',
    careerOutlook: 'Extremely high demand as enterprises migrate legacy workloads to modern multi-cloud and hybrid environments.',
    emergingSkillsToWatch: [
      { name: 'Platform Engineering & Backstage', relevance: 'Developer self-service', description: 'Building internal developer portals and standardized deployment golden paths' },
      { name: 'FinOps (Cloud Cost Optimization)', relevance: 'Executive priority', description: 'Continuous cloud cost auditing, reserved instances, and workload right-sizing' },
      { name: 'Serverless & Edge Compute', relevance: 'Low latency architecture', description: 'Cloudflare Workers, AWS Lambda, and global edge CDNs' }
    ],
    skills: [
      { id: 'ce-cloud', name: 'AWS / GCP / Azure Core', category: 'Cloud', industryRequired: 90, industryDemand: 'Very High', defaultUserLevel: 'intermediate', description: 'Compute, VPC networking, storage buckets, and IAM security' },
      { id: 'ce-iac', name: 'Terraform (IaC)', category: 'Automation', industryRequired: 85, industryDemand: 'Very High', defaultUserLevel: 'beginner', description: 'Declarative infrastructure management, state files, and reusable modules' },
      { id: 'ce-k8s', name: 'Kubernetes & Containers', category: 'Orchestration', industryRequired: 85, industryDemand: 'Very High', defaultUserLevel: 'none', description: 'Container pods, Helm charts, ingress controllers, and cluster auto-scaling' },
      { id: 'ce-cicd', name: 'CI/CD Pipelines', category: 'DevOps', industryRequired: 80, industryDemand: 'High', defaultUserLevel: 'intermediate', description: 'GitHub Actions, GitLab CI, automated testing, and artifact deployment' },
      { id: 'ce-linux', name: 'Linux Administration & Bash', category: 'Systems', industryRequired: 85, industryDemand: 'High', defaultUserLevel: 'advanced', description: 'Systemd, SSH, shell scripting, performance diagnostics, and permissions' },
      { id: 'ce-observability', name: 'Observability & Monitoring', category: 'Operations', industryRequired: 75, industryDemand: 'High', defaultUserLevel: 'beginner', description: 'Prometheus, Grafana, OpenTelemetry, and log aggregation' }
    ]
  }
];

export const EMERGING_SKILLS: EmergingSkill[] = [
  {
    id: 'gen-ai',
    name: 'Generative AI',
    currentDemand: 'Very High',
    growthPercentage: '+82%',
    trendIndicator: '↑ Rapidly Growing',
    description: 'Generative AI is increasingly appearing across software, analytics, marketing, automation, and AI-focused roles.',
    category: 'Artificial Intelligence',
    rank: 1,
    applicableCareers: ['Data Scientist', 'AI/ML Engineer', 'Software Developer', 'Data Analyst']
  },
  {
    id: 'ai-agents',
    name: 'AI Agents',
    currentDemand: 'Very High',
    growthPercentage: '+74%',
    trendIndicator: '↑ High Acceleration',
    description: 'Autonomous systems that break down multi-step tasks, use external tools, and execute workflows without manual intervention.',
    category: 'Agentic AI',
    rank: 2,
    applicableCareers: ['AI/ML Engineer', 'Software Developer', 'Data Scientist']
  },
  {
    id: 'llm-eng',
    name: 'Large Language Models',
    currentDemand: 'High',
    growthPercentage: '+68%',
    trendIndicator: '↑ Strong Momentum',
    description: 'Specialized techniques for prompt optimization, parameter-efficient fine-tuning (LoRA), and retrieval-augmented generation (RAG).',
    category: 'Artificial Intelligence',
    rank: 3,
    applicableCareers: ['Data Scientist', 'AI/ML Engineer']
  },
  {
    id: 'mlops',
    name: 'MLOps',
    currentDemand: 'High',
    growthPercentage: '+61%',
    trendIndicator: '↑ Strong Momentum',
    description: 'Production operationalization of machine learning models including versioning, pipeline automation, and drift monitoring.',
    category: 'DevOps / AI',
    rank: 4,
    applicableCareers: ['AI/ML Engineer', 'Data Scientist', 'Cloud Engineer']
  },
  {
    id: 'cloud-computing',
    name: 'Cloud Computing',
    currentDemand: 'High',
    growthPercentage: '+45%',
    trendIndicator: '↑ Steady Expansion',
    description: 'Enterprise shift toward distributed cloud-native microservices, multi-cloud redundancy, and serverless compute.',
    category: 'Infrastructure',
    rank: 5,
    applicableCareers: ['Cloud Engineer', 'Software Developer', 'Data Scientist', 'Cybersecurity Analyst']
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity & AI Defense',
    currentDemand: 'Very High',
    growthPercentage: '+54%',
    trendIndicator: '↑ High Acceleration',
    description: 'Securing cloud assets, AI models, APIs, and enterprise identity against automated cyber threats and prompt manipulation.',
    category: 'Security',
    rank: 6,
    applicableCareers: ['Cybersecurity Analyst', 'Cloud Engineer', 'Software Developer']
  },
  {
    id: 'data-eng',
    name: 'Data Engineering & Lakehouses',
    currentDemand: 'High',
    growthPercentage: '+49%',
    trendIndicator: '↑ Steady Expansion',
    description: 'Building modern Apache Iceberg/Delta lakehouses, streaming pipelines, and clean data contracts for downstream consumers.',
    category: 'Data Architecture',
    rank: 7,
    applicableCareers: ['Data Analyst', 'Data Scientist', 'Cloud Engineer']
  },
  {
    id: 'automation',
    name: 'Intelligent Automation',
    currentDemand: 'High',
    growthPercentage: '+40%',
    trendIndicator: '↑ Steady Expansion',
    description: 'End-to-end robotic and API automation combined with lightweight AI decision gates to eliminate repetitive operations.',
    category: 'Productivity & DevOps',
    rank: 8,
    applicableCareers: ['Software Developer', 'Data Analyst', 'Cloud Engineer']
  }
];

export const FUTURE_TREND_DATA: FutureTrendDataPoint[] = [
  { year: '2024', generativeAI: 48, aiAgents: 25, cloudComputing: 65, mlops: 38, cybersecurity: 52 },
  { year: '2025', generativeAI: 72, aiAgents: 48, cloudComputing: 73, mlops: 55, cybersecurity: 64 },
  { year: '2026', generativeAI: 86, aiAgents: 70, cloudComputing: 81, mlops: 72, cybersecurity: 76 },
  { year: '2027', generativeAI: 94, aiAgents: 85, cloudComputing: 88, mlops: 84, cybersecurity: 88 },
  { year: '2028', generativeAI: 98, aiAgents: 94, cloudComputing: 93, mlops: 91, cybersecurity: 96 }
];

export const SKILL_LEVEL_SCORES: Record<SkillLevel, number> = {
  none: 0,
  beginner: 35,
  intermediate: 65,
  advanced: 90
};
