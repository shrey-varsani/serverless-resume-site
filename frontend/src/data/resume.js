export const RESUME_PROFILE = {
  brand: 'SHREY VARSANI',
  fullName: 'Shrey Varsani',
  initials: 'SV',
  emblemSubtitle: 'AWS · DevOps',
  availability: 'Open to Internships',
  availabilityShort: 'Open',
  badge: 'BE Computer Eng · GTU',
  location: 'Ahmedabad, Gujarat, India',
  locationShort: 'Ahmedabad, IN',
  title: 'Backend, Cloud & DevOps Engineer',
  summary:
    'Computer Engineering undergraduate at Vishwakarma Government Engineering College (GTU) focused on building reliable backend services, automated AWS cloud infrastructure with Terraform, and repeatable CI/CD pipelines.',
  email: 'shrey.varsani@example.com', // TODO: replace with your email address
  githubLabel: 'github.com/shrey-varsani',
  githubUrl: 'https://github.com/shrey-varsani',
  linkedinLabel: 'linkedin.com/in/your-linkedin-handle', // TODO: replace with your LinkedIn handle
  linkedinUrl: 'https://www.linkedin.com/in/your-linkedin-handle', // TODO: replace with your LinkedIn URL
  experienceTag: 'CLASS OF 2027',
  regionTag: 'AP-SOUTH-1',
  pdfFilename: 'Shrey_Varsani_Resume.pdf',
  jsonFilename: 'shrey-varsani-resume.json',
  footerMeta: 'Shrey Varsani · Serverless Resume · Hosted on S3 + CloudFront',
  footerMetaShort: 'Shrey Varsani · S3 + CloudFront',
};

export const IMPACT_METRICS = [
  {
    label: 'Featured Systems',
    value: '3',
    detail: 'Three-tier HA, serverless CI/CD, and distributed task queue',
    accent: 'default',
  },
  {
    label: 'AWS Core Stack',
    value: '8+',
    detail: 'S3, CloudFront, Lambda, API Gateway, DynamoDB, VPC, ALB, RDS',
    accent: 'primary',
  },
  {
    label: 'Infra & Delivery',
    value: 'IaC + CI/CD',
    detail: 'Terraform-managed resources and GitHub Actions automation',
    accent: 'secondary',
  },
];

export const CASE_STUDIES = [
  {
    id: 'ha-three-tier-web-app',
    kicker: 'AWS · VPC · ALB · RDS',
    title: 'Highly Available Three-Tier Web App',
    summary:
      'Architected a fault-tolerant web, application, and database deployment across isolated subnets with load balancing and auto-scaling to remove single points of failure and keep backend workloads off the public internet.',
    tags: ['AWS', 'VPC', 'ALB', 'EC2', 'RDS', 'Terraform', 'Docker'],
    outcome: 'Multi-AZ network isolation',
    outcomeTone: 'primary',
    companyYear: 'Cloud Project',
    role: 'Infrastructure & Backend Design',
    repoUrl: 'https://github.com/shrey-varsani/three-tier-web-app', // TODO: verify repo URL
    problem:
      'Single-instance web deployments expose application and database tiers to unnecessary public surface area and fail completely during a single instance or availability zone disruption.',
    architecture: [
      'Segmented the VPC into public, private application, and isolated database subnets across multiple Availability Zones.',
      'Placed an internet-facing Application Load Balancer in public subnets to route traffic to auto-scaled EC2 application instances in private subnets.',
      'Restricted database access to the application security group inside private subnets using RDS with automated failover support.',
      'Codified networking, security groups, and compute modules in Terraform for repeatable provisioning and teardown.',
    ],
    tradeoffs:
      'Multi-AZ NAT Gateways and load balancers increase baseline AWS cost compared to a single EC2 box; Terraform makes it easy to spin up and tear down cleanly between test runs.',
    diagramCaption: 'Public edge to private application and isolated database tiers',
    diagramNodes: [
      {
        id: 'alb',
        layer: '01 · Entry Tier',
        label: 'Public ALB',
        sublabel: 'Multi-AZ Routing',
        tone: 'neutral',
        service: 'AWS Application Load Balancer',
        summary:
          'Terminates incoming HTTP/HTTPS traffic inside public subnets and health-checks application targets before forwarding requests.',
        throughput: 'Auto-scaled listeners',
        latency: 'Health-check gated',
        config: [
          'Deployed across multiple Availability Zones',
          'Target group health checks on app port',
          'Security group allows only web ingress',
        ],
        resilience:
          'Unhealthy instances are automatically drained and replaced without dropping public traffic.',
        costNote: 'Eliminates manual reverse-proxy single points of failure.',
      },
      {
        id: 'ec2',
        layer: '02 · Application Tier',
        label: 'EC2 ASG',
        sublabel: 'Private Subnets',
        tone: 'primary',
        service: 'Auto Scaling Group (EC2 + Docker)',
        summary:
          'Runs containerized backend services inside private subnets with no direct public IP assignment.',
        throughput: 'Horizontal scale-out',
        latency: 'Local VPC routing',
        config: [
          'Launch template with containerized runtime',
          'Outbound updates routed via NAT Gateway',
          'Ingress restricted to ALB security group',
        ],
        resilience:
          'Spans multiple AZs so an instance or zone issue triggers automatic replacement.',
        costNote: 'Right-sized instances scale with demand instead of permanent over-provisioning.',
      },
      {
        id: 'rds',
        layer: '03 · Data Tier',
        label: 'RDS',
        sublabel: 'Isolated DB',
        tone: 'secondary',
        service: 'Amazon RDS (Private Subnet Group)',
        summary:
          'Managed relational database placed in dedicated database subnets unreachable from the public internet.',
        throughput: 'Managed storage I/O',
        latency: 'Single-AZ / Multi-AZ ready',
        config: [
          'DB subnet group across isolated subnets',
          'Ingress allowed only from app security group',
          'Automated backups and parameter groups',
        ],
        resilience:
          'Strict least-privilege security groups isolate state from direct external exposure.',
        costNote: 'Offloads patching and backup management from self-managed DB servers.',
      },
    ],
    benchmarks: [
      { label: 'Tier Exposure', before: 'Single public host', after: 'Isolated subnets', delta: '3-tier' },
      { label: 'Availability', before: 'Single AZ', after: 'Multi-AZ', delta: 'HA' },
      { label: 'Provisioning', before: 'Manual console', after: 'Terraform IaC', delta: 'Repeatable' },
    ],
  },
  {
    id: 'serverless-resume-site',
    kicker: 'S3 · CLOUDFRONT · LAMBDA · DYNAMODB',
    title: 'Serverless Resume Site with CI/CD',
    summary:
      'Built a static resume platform (12 React components) paired with a 0-dependency Node.js visitor counter API, 15 Terraform-defined AWS resources, and 3 automated GitHub Actions CI jobs for $0 offline validation.',
    tags: [
      'React',
      'AWS S3',
      'CloudFront',
      'API Gateway',
      'Lambda',
      'DynamoDB',
      'Terraform',
      'GitHub Actions',
    ],
    outcome: 'Serverless edge + automated CI/CD',
    outcomeTone: 'secondary',
    companyYear: 'Cloud Project #1',
    role: 'Full-Stack Cloud & CI/CD',
    repoUrl: 'https://github.com/shrey-varsani/serverless-resume-site',
    problem:
      'Running a traditional server for a personal resume wastes idle compute and requires manual patching, certificate renewal, and deployment steps on every content update.',
    architecture: [
      'Built an offline-safe static resume site with 12 modular React + Vite + Tailwind CSS components, gracefully falling back to offline mode when the counter API is unreachable.',
      'Simulated AWS Lambda and DynamoDB locally with 0 external npm dependencies by writing a Node.js visitor counter API (GET/POST /views, OPTIONS CORS) backed by JSON file persistence.',
      'Codified 15 Terraform resources across 5 AWS layers (S3, DynamoDB, CloudWatch/IAM, Lambda, API Gateway HTTP API v2) with IAM scoped to 2 DynamoDB actions and 2 log actions for repeatable, credential-free validation.',
      'Automated build, syntax, and IaC checks across 3 independent GitHub Actions CI jobs on every push and pull request to main, catching errors early at $0 cloud cost.',
    ],
    tradeoffs:
      'Static hosting with edge caching requires cache invalidation after updates and a separate serverless API endpoint for dynamic state like the visitor counter.',
    diagramCaption: 'Edge-cached static delivery plus planned Day 3 visitor counter API',
    diagramNodes: [
      {
        id: 'gha',
        layer: '01 · CI/CD',
        label: 'GitHub Actions',
        sublabel: 'Build & Sync',
        tone: 'neutral',
        service: 'GitHub Actions + Terraform',
        summary:
          'Automates frontend builds, S3 asset syncing, CloudFront invalidations, and Terraform infrastructure management on pushes to main.',
        throughput: 'Push-triggered pipeline',
        latency: 'Automated deploys',
        config: [
          'Builds Vite production bundle to dist/',
          'Syncs static artifacts to S3 bucket',
          'Terraform tracks cloud resource state',
        ],
        resilience:
          'Version-controlled infrastructure avoids manual configuration drift across environments.',
        costNote: 'Runs within standard GitHub Actions free-tier minutes for small repos.',
      },
      {
        id: 'cf-s3',
        layer: '02 · Hosting & CDN',
        label: 'CloudFront + S3',
        sublabel: 'Static Edge',
        tone: 'primary',
        service: 'Amazon S3 + CloudFront CDN',
        summary:
          'Delivers compiled HTML, CSS, and JS globally over HTTPS from CloudFront edge locations backed by object storage.',
        throughput: 'Global edge caching',
        latency: 'Low-latency static fetch',
        config: [
          'Static bundle produced by Vite',
          'Origin access restricted to CloudFront',
          'Cache invalidation on asset deploy',
        ],
        resilience:
          'Zero origin server instances to crash, reboot, or patch for traffic spikes.',
        costNote: 'Pay-per-request static delivery with negligible idle cost.',
      },
      {
        id: 'apigw-lambda',
        layer: '03 · Counter API (Day 3)',
        label: 'API GW + Lambda',
        sublabel: 'Atomic Update',
        tone: 'neutral',
        service: 'API Gateway + AWS Lambda',
        summary:
          'Planned serverless endpoint that handles visitor counter requests from the Footer.jsx slot with zero always-on backend servers.',
        throughput: 'On-demand scaling',
        latency: 'No idle runtime',
        config: [
          'HTTP API route for counter read/increment',
          'Least-privilege IAM role for DynamoDB',
          'CORS scoped to site domain',
        ],
        resilience:
          'Stateless function design handles concurrent requests independently.',
        costNote: 'Scales to zero when nobody is visiting the resume.',
      },
      {
        id: 'dynamodb',
        layer: '04 · Persistence (Day 3)',
        label: 'DynamoDB',
        sublabel: 'Counter State',
        tone: 'secondary',
        service: 'Amazon DynamoDB',
        summary:
          'Managed NoSQL table storing the persistent visitor count via atomic update expressions.',
        throughput: 'Serverless capacity',
        latency: 'Single-digit ms target',
        config: [
          'On-demand billing mode',
          'Atomic ADD expression prevents race conditions',
          'Single counter item keyed cleanly',
        ],
        resilience:
          'Managed replication and durability without maintaining a database server.',
        costNote: 'Pay-per-request pricing fits portfolio traffic profiles.',
      },
    ],
    benchmarks: [
      { label: 'Idle Servers', before: 'Always-on VM', after: '0 servers', delta: 'Serverless' },
      { label: 'Asset Delivery', before: 'Single region', after: 'CloudFront CDN', delta: 'Edge cached' },
      { label: 'Deployments', before: 'Manual SSH', after: 'GitHub Actions', delta: 'Automated' },
    ],
  },
  {
    id: 'distributed-task-queue',
    kicker: 'PYTHON · REDIS · POSTGRESQL · DOCKER',
    title: 'Distributed Task Queue & Job Scheduler',
    summary:
      'Implemented an asynchronous background job system supporting scheduled execution, concurrent workers, retry backoff, and dead-letter handling so long-running tasks stay reliable and decoupled from request handlers.',
    tags: ['Python', 'Redis', 'PostgreSQL', 'Docker', 'REST API'],
    outcome: 'Async retries + dead-letter handling',
    outcomeTone: 'primary',
    companyYear: 'Backend Project',
    role: 'Backend & Systems Engineering',
    repoUrl: 'https://github.com/shrey-varsani/distributed-task-queue-scheduler', // TODO: verify repo URL
    problem:
      'Running heavy or flaky jobs synchronously inside HTTP request handlers blocks API workers, increases timeouts, and loses work whenever a downstream dependency hiccups.',
    architecture: [
      'Accepted job submissions via a REST API that validates payloads, records initial state in PostgreSQL, and enqueues task IDs into Redis.',
      'Ran concurrent containerized Python workers to pull queued jobs, execute tasks asynchronously, and persist completion or failure metadata.',
      'Added retry backoff policies for transient failures and routed exhausted jobs to a dead-letter state for inspection and replay.',
      'Packaged API, scheduler, worker, broker, and database services with Docker for reproducible local multi-service execution.',
    ],
    tradeoffs:
      'Asynchronous queues introduce eventual consistency for callers, so job status polling/endpoints and idempotent task handlers are required.',
    diagramCaption: 'Decoupled submission, Redis broker, worker pool, and durable job state',
    diagramNodes: [
      {
        id: 'api',
        layer: '01 · Submission',
        label: 'REST API',
        sublabel: 'FastAPI / HTTP',
        tone: 'neutral',
        service: 'Python REST API',
        summary:
          'Validates incoming job definitions, persists metadata, and returns immediately after enqueueing work.',
        throughput: 'Non-blocking ingress',
        latency: 'Decoupled from runtime',
        config: [
          'Immediate task ID response',
          'Payload validation before enqueue',
          'Status lookup endpoints by job ID',
        ],
        resilience:
          'API responsiveness stays insulated from slow or failing downstream tasks.',
        costNote: 'Keeps request workers free for lightweight user traffic.',
      },
      {
        id: 'redis',
        layer: '02 · Broker',
        label: 'Redis Queue',
        sublabel: 'Pending Jobs',
        tone: 'primary',
        service: 'Redis Message Broker',
        summary:
          'Buffers pending and scheduled job IDs between producers and concurrent worker processes.',
        throughput: 'In-memory queue ops',
        latency: 'Fast dispatch',
        config: [
          'Queues separated for active vs scheduled tasks',
          'Backoff delay handling for retries',
          'Containerized service definition',
        ],
        resilience:
          'Absorbs submission bursts while workers drain jobs at a sustainable pace.',
        costNote: 'Lightweight broker footprint inside Docker.',
      },
      {
        id: 'workers',
        layer: '03 · Execution',
        label: 'Worker Pool',
        sublabel: 'Concurrent Python',
        tone: 'neutral',
        service: 'Python Background Workers',
        summary:
          'Processes tasks concurrently with retry backoff and moves repeatedly failing jobs into a dead-letter queue/state.',
        throughput: 'Horizontally scalable',
        latency: 'Isolated failure domain',
        config: [
          'Configurable retry attempts & backoff',
          'Dead-letter handling after max retries',
          'Structured task lifecycle transitions',
        ],
        resilience:
          'Worker failures or transient exceptions trigger controlled retries instead of silent drops.',
        costNote: 'Scale worker replicas independently of the API service.',
      },
      {
        id: 'postgres',
        layer: '04 · State Store',
        label: 'PostgreSQL',
        sublabel: 'Durable Status',
        tone: 'secondary',
        service: 'PostgreSQL Job Ledger',
        summary:
          'Persists job definitions, execution timestamps, retry counts, and terminal states for auditing and replay.',
        throughput: 'Relational queries',
        latency: 'ACID state tracking',
        config: [
          'Tracks queued / running / succeeded / dead states',
          'Stores error context for failed attempts',
          'Supports inspection and replay queries',
        ],
        resilience:
          'Durable database record ensures execution history survives worker restarts.',
        costNote: 'Separates durable audit history from fast in-memory queueing.',
      },
    ],
    benchmarks: [
      { label: 'Execution Model', before: 'Sync HTTP handler', after: 'Async worker pool', delta: 'Decoupled' },
      { label: 'Failure Handling', before: 'Request timeout', after: 'Retry + DLQ', delta: 'Resilient' },
      { label: 'Runtime Setup', before: 'Manual local deps', after: 'Dockerized stack', delta: 'Portable' },
    ],
  },
];

export const BENCHMARKS = [
  {
    id: 'compare-infra',
    kicker: 'DESIGN 01 · AVAILABILITY',
    title: 'Single-Instance Host vs. Three-Tier HA',
    summary:
      'Moved web, application, and database responsibilities into isolated VPC subnets behind an Application Load Balancer and Auto Scaling Group.',
    beforeLabel: 'Baseline',
    beforeValue: 'Single AZ',
    afterLabel: 'Target Architecture',
    afterValue: 'Multi-AZ HA',
    linkedStudyId: 'ha-three-tier-web-app',
  },
  {
    id: 'compare-delivery',
    kicker: 'DESIGN 02 · DEPLOYMENT',
    title: 'Manual Server Setup vs. Serverless CI/CD',
    summary:
      'Replaced manual server maintenance with S3 + CloudFront static hosting, Terraform state, and GitHub Actions automation.',
    beforeLabel: 'Baseline',
    beforeValue: 'Manual SSH',
    afterLabel: 'Target Architecture',
    afterValue: 'IaC + CI/CD',
    linkedStudyId: 'serverless-resume-site',
  },
];

export const EXPERIENCE = [
  {
    id: 'vgec-education',
    period: 'EXPECTED 2027',
    company: 'Vishwakarma Government Engineering College (GTU)',
    location: 'Ahmedabad, Gujarat, India',
    role: 'BE in Computer Engineering',
    bullets: [
      'Building hands-on projects across backend engineering, AWS cloud architecture, Linux systems, networking, and CI/CD automation.',
      'Focusing on reproducible infrastructure using Terraform, containerized deployments with Docker, and fault-tolerant API/worker patterns.',
    ],
    stack: ['AWS', 'Terraform', 'Docker', 'Python', 'PostgreSQL', 'Linux', 'GitHub Actions'],
  },
  {
    id: 'independent-cloud-projects',
    period: 'ONGOING',
    company: 'Personal Cloud & Backend Portfolio',
    location: 'github.com/shrey-varsani',
    role: 'Independent Builder — Cloud, DevOps & Backend',
    bullets: [
      'Built a serverless resume platform with 12 React components, a 0-dependency Node.js visitor counter API, 15 Terraform-defined AWS resources (S3, DynamoDB, Lambda, IAM, API Gateway v2), and 3 GitHub Actions CI jobs validated offline at $0 cloud cost.',
      'Implementing a multi-AZ three-tier web application architecture and a Redis + PostgreSQL distributed task queue & job scheduler.',
    ],
    stack: [
      'React',
      'AWS S3',
      'CloudFront',
      'API Gateway',
      'Lambda',
      'DynamoDB',
      'VPC',
      'ALB',
      'EC2',
      'RDS',
      'Redis',
      'REST API',
    ],
  },
];

export const STACK_CATEGORIES = [
  {
    label: 'Cloud & DevOps',
    tone: 'neutral',
    items: [
      'AWS',
      'AWS S3',
      'CloudFront',
      'Lambda',
      'API Gateway',
      'DynamoDB',
      'VPC',
      'ALB',
      'EC2',
      'RDS',
      'Terraform',
      'Docker',
      'GitHub Actions',
      'Linux',
      'Nginx',
    ],
  },
  {
    label: 'Languages & Backend',
    tone: 'primary',
    items: ['Python', 'JavaScript', 'SQL', 'Bash', 'Node.js', 'FastAPI', 'PostgreSQL', 'Redis', 'REST API', 'React'],
  },
];

export const CREDENTIALS = [
  {
    id: 'vgec-gtu',
    title: 'BE in Computer Engineering',
    subtitle: 'Vishwakarma Government Engineering College (GTU) · Expected 2027',
    icon: 'school',
  },
  {
    id: 'focus-areas',
    title: 'Backend, Cloud & DevOps Engineering',
    subtitle: 'Ahmedabad, Gujarat, India · github.com/shrey-varsani',
    icon: 'award',
  },
];

export const resume = RESUME_PROFILE;
export default RESUME_PROFILE;
