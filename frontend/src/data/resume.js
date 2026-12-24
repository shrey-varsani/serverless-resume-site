export const resume = {
  header: {
    name: "Shrey Varsani",
    role: "Backend, Cloud & DevOps Engineer",
    email: "shrey.varsani@example.com", // TODO: replace with your email address
    location: "Ahmedabad, Gujarat, India",
    links: {
      github: "https://github.com/shrey-varsani",
      linkedin: "https://www.linkedin.com/in/your-linkedin-handle", // TODO: replace with your LinkedIn URL
    },
  },

  summary:
    "Computer Engineering undergraduate focused on building reliable backend services, automated cloud infrastructure, and repeatable CI/CD pipelines. Hands-on work includes a serverless resume platform provisioned with Terraform and deployed via GitHub Actions on AWS S3, CloudFront, API Gateway, Lambda, and DynamoDB; a highly available three-tier web application with network isolation and load balancing; and a distributed task queue and job scheduler designed for asynchronous execution, retries, and fault recovery.",

  projects: [
    {
      title: "Highly Available Three-Tier Web App",
      description:
        "Architected a fault-tolerant web, application, and database deployment across isolated subnets with load balancing and auto-scaling to remove single points of failure and keep backend workloads off the public internet.",
      techStack: ["AWS", "VPC", "ALB", "EC2", "RDS", "Terraform", "Docker"],
      repoUrl: "https://github.com/shrey-varsani/three-tier-web-app", // TODO: verify repo URL
    },
    {
      title: "Serverless Resume Site with CI/CD",
      description:
        "Built a globally cached static resume hosted on AWS S3 behind CloudFront, paired with an atomic DynamoDB visitor counter served through API Gateway and Lambda, with all infrastructure defined in Terraform and deployed via GitHub Actions.",
      techStack: [
        "React",
        "AWS S3",
        "CloudFront",
        "API Gateway",
        "Lambda",
        "DynamoDB",
        "Terraform",
        "GitHub Actions",
      ],
      repoUrl: "https://github.com/shrey-varsani/serverless-resume-site",
    },
    {
      title: "Distributed Task Queue & Job Scheduler",
      description:
        "Implemented an asynchronous background job system supporting scheduled execution, concurrent workers, retry backoff, and dead-letter handling so long-running tasks stay reliable and decoupled from request handlers.",
      techStack: ["Python", "Redis", "PostgreSQL", "Docker", "REST API"],
      repoUrl:
        "https://github.com/shrey-varsani/distributed-task-queue-scheduler", // TODO: verify repo URL
    },
  ],

  skills: [
    {
      category: "Languages",
      items: ["Python", "JavaScript", "SQL", "Bash", "HTML/CSS"],
    },
    {
      category: "Cloud & DevOps",
      items: [
        "AWS (S3, CloudFront, Lambda, API Gateway, EC2, RDS, VPC, IAM)",
        "Terraform",
        "Docker",
        "GitHub Actions",
        "Linux",
        "Nginx",
      ],
    },
    {
      category: "Databases & Backend",
      items: [
        "PostgreSQL",
        "DynamoDB",
        "Redis",
        "REST APIs",
        "Node.js",
        "FastAPI",
      ],
    },
  ],

  education: [
    {
      degree: "BE in Computer Engineering",
      institution: "Vishwakarma Government Engineering College (GTU)",
      expectedGraduation: "2027",
      location: "Ahmedabad, Gujarat, India",
    },
  ],
};

export default resume;
