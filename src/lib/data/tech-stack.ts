import type { LucideIcon } from "lucide-react";
import {
	Accessibility,
	Activity,
	BarChart3,
	Binary,
	Bot,
	Boxes,
	Braces,
	BrainCircuit,
	Cloud,
	CloudCog,
	Component,
	Container,
	Database,
	DraftingCompass,
	FileCode2,
	FileJson,
	FlaskConical,
	Gauge,
	GitBranch,
	Globe,
	Layers,
	Paintbrush,
	PenLine,
	Plug,
	Radio,
	Search,
	Send,
	Server,
	ServerCog,
	Share2,
	Terminal,
	TestTube2,
	Zap,
} from "lucide-react";

export const techCategories = [
	"Languages",
	"Frontend",
	"Backend & APIs",
	"AI & LLM",
	"Data, Cloud & DevOps",
	"Testing & Observability",
] as const;

export type TechCategory = (typeof techCategories)[number];

export interface TechNode {
	id: string;
	name: string;
	/** Shorter label used in tight visualizations such as the constellation. */
	shortName?: string;
	icon: LucideIcon;
	category: TechCategory;
	proficiency: number; // 1-100
	relatedProjects: string[];
}

export interface TechConnection {
	from: string;
	to: string;
	strength: number; // 1-5, how closely related
}

export const techNodes: TechNode[] = [
	// Languages
	{
		id: "typescript",
		name: "TypeScript",
		icon: FileCode2,
		category: "Languages",
		proficiency: 95,
		relatedProjects: ["Geotab", "Razorpay", "Portfolio Website"],
	},
	{
		id: "javascript",
		name: "JavaScript (ES6+)",
		shortName: "JavaScript",
		icon: Braces,
		category: "Languages",
		proficiency: 92,
		relatedProjects: ["Razorpay", "Meesho"],
	},
	{
		id: "golang",
		name: "Go (Golang)",
		shortName: "Go",
		icon: Terminal,
		category: "Languages",
		proficiency: 88,
		relatedProjects: ["Geotab", "Razorpay"],
	},
	{
		id: "python",
		name: "Python",
		icon: Binary,
		category: "Languages",
		proficiency: 78,
		relatedProjects: [],
	},
	{
		id: "sql",
		name: "SQL",
		icon: Database,
		category: "Languages",
		proficiency: 90,
		relatedProjects: ["Geotab", "Razorpay", "Meesho"],
	},

	// Frontend
	{
		id: "react",
		name: "React",
		icon: Component,
		category: "Frontend",
		proficiency: 95,
		relatedProjects: ["Geotab", "Razorpay", "Meesho", "Portfolio Website"],
	},
	{
		id: "nextjs",
		name: "Next.js (App Router, SSR)",
		shortName: "Next.js",
		icon: Globe,
		category: "Frontend",
		proficiency: 94,
		relatedProjects: ["Geotab", "Portfolio Website"],
	},
	{
		id: "redux-toolkit",
		name: "Redux Toolkit",
		shortName: "Redux Toolkit",
		icon: Layers,
		category: "Frontend",
		proficiency: 90,
		relatedProjects: ["Razorpay", "Meesho"],
	},
	{
		id: "tailwind",
		name: "Tailwind CSS",
		icon: Paintbrush,
		category: "Frontend",
		proficiency: 90,
		relatedProjects: ["Portfolio Website"],
	},
	{
		id: "module-federation",
		name: "Webpack Module Federation",
		shortName: "Module Federation",
		icon: Share2,
		category: "Frontend",
		proficiency: 82,
		relatedProjects: ["Razorpay"],
	},
	{
		id: "wcag",
		name: "Accessibility (WCAG 2.2)",
		shortName: "Accessibility",
		icon: Accessibility,
		category: "Frontend",
		proficiency: 84,
		relatedProjects: ["Geotab"],
	},

	// Backend & APIs
	{
		id: "nodejs-express",
		name: "Node.js / Express.js",
		shortName: "Node.js",
		icon: Server,
		category: "Backend & APIs",
		proficiency: 92,
		relatedProjects: ["Meesho", "Portfolio Website"],
	},
	{
		id: "nestjs",
		name: "NestJS",
		icon: ServerCog,
		category: "Backend & APIs",
		proficiency: 88,
		relatedProjects: ["Geotab"],
	},
	{
		id: "rest-apis",
		name: "REST APIs",
		icon: Plug,
		category: "Backend & APIs",
		proficiency: 92,
		relatedProjects: ["Geotab", "Portfolio Website"],
	},
	{
		id: "grpc",
		name: "gRPC",
		icon: Radio,
		category: "Backend & APIs",
		proficiency: 88,
		relatedProjects: ["Geotab", "Razorpay"],
	},
	{
		id: "messaging",
		name: "Kafka / Google Pub/Sub",
		shortName: "Kafka · PubSub",
		icon: Send,
		category: "Backend & APIs",
		proficiency: 86,
		relatedProjects: ["Geotab", "Razorpay"],
	},

	// AI & LLM
	{
		id: "gemini-vertex",
		name: "Gemini on Vertex AI",
		shortName: "Gemini · Vertex",
		icon: BrainCircuit,
		category: "AI & LLM",
		proficiency: 88,
		relatedProjects: ["Geotab"],
	},
	{
		id: "structured-tool-calling",
		name: "Structured Outputs & Tool Calling",
		shortName: "Structured Outputs",
		icon: FileJson,
		category: "AI & LLM",
		proficiency: 86,
		relatedProjects: ["Geotab"],
	},
	{
		id: "ai-agents-mcp",
		name: "AI Agents & MCP",
		shortName: "Agents · MCP",
		icon: Bot,
		category: "AI & LLM",
		proficiency: 82,
		relatedProjects: [],
	},
	{
		id: "rag",
		name: "RAG & Vector Search",
		shortName: "RAG · Search",
		icon: Search,
		category: "AI & LLM",
		proficiency: 80,
		relatedProjects: [],
	},
	{
		id: "prompt-engineering",
		name: "Prompt Engineering",
		shortName: "Prompt Design",
		icon: PenLine,
		category: "AI & LLM",
		proficiency: 86,
		relatedProjects: ["Geotab"],
	},
	{
		id: "llm-evals",
		name: "LLM Evals",
		icon: Gauge,
		category: "AI & LLM",
		proficiency: 78,
		relatedProjects: [],
	},

	// Data, Cloud & DevOps
	{
		id: "postgresql",
		name: "PostgreSQL",
		icon: Database,
		category: "Data, Cloud & DevOps",
		proficiency: 90,
		relatedProjects: ["Geotab", "Portfolio Website"],
	},
	{
		id: "bigquery",
		name: "BigQuery",
		icon: BarChart3,
		category: "Data, Cloud & DevOps",
		proficiency: 86,
		relatedProjects: ["Geotab"],
	},
	{
		id: "redis",
		name: "Redis",
		icon: Zap,
		category: "Data, Cloud & DevOps",
		proficiency: 88,
		relatedProjects: ["Razorpay", "Meesho"],
	},
	{
		id: "gcp",
		name: "GCP (GKE, Cloud Monitoring)",
		shortName: "GCP · GKE",
		icon: Cloud,
		category: "Data, Cloud & DevOps",
		proficiency: 88,
		relatedProjects: ["Geotab"],
	},
	{
		id: "aws",
		name: "AWS (EKS)",
		shortName: "AWS · EKS",
		icon: CloudCog,
		category: "Data, Cloud & DevOps",
		proficiency: 84,
		relatedProjects: ["Razorpay"],
	},
	{
		id: "docker",
		name: "Docker",
		icon: Container,
		category: "Data, Cloud & DevOps",
		proficiency: 88,
		relatedProjects: ["Geotab"],
	},
	{
		id: "kubernetes",
		name: "Kubernetes",
		icon: Boxes,
		category: "Data, Cloud & DevOps",
		proficiency: 86,
		relatedProjects: ["Geotab", "Razorpay"],
	},
	{
		id: "terraform",
		name: "Terraform (IaC)",
		shortName: "Terraform",
		icon: DraftingCompass,
		category: "Data, Cloud & DevOps",
		proficiency: 82,
		relatedProjects: ["Geotab"],
	},
	{
		id: "cicd",
		name: "CI/CD (GitLab & GitHub Actions)",
		shortName: "CI/CD",
		icon: GitBranch,
		category: "Data, Cloud & DevOps",
		proficiency: 88,
		relatedProjects: ["Geotab", "Razorpay"],
	},

	// Testing & Observability
	{
		id: "jest-vitest",
		name: "Jest & Vitest",
		icon: FlaskConical,
		category: "Testing & Observability",
		proficiency: 88,
		relatedProjects: ["Geotab", "Meesho"],
	},
	{
		id: "e2e-testing",
		name: "Playwright & Cypress",
		shortName: "Playwright · Cypress",
		icon: TestTube2,
		category: "Testing & Observability",
		proficiency: 86,
		relatedProjects: ["Geotab", "Razorpay"],
	},
	{
		id: "observability",
		name: "Prometheus & Grafana",
		shortName: "Prometheus · Grafana",
		icon: Activity,
		category: "Testing & Observability",
		proficiency: 84,
		relatedProjects: ["Razorpay"],
	},
];

export const techConnections: TechConnection[] = [
	// Languages
	{ from: "typescript", to: "javascript", strength: 5 },
	{ from: "typescript", to: "golang", strength: 4 },
	{ from: "typescript", to: "sql", strength: 4 },
	{ from: "javascript", to: "sql", strength: 3 },
	{ from: "python", to: "sql", strength: 2 },

	// Frontend
	{ from: "react", to: "nextjs", strength: 5 },
	{ from: "react", to: "redux-toolkit", strength: 5 },
	{ from: "react", to: "tailwind", strength: 4 },
	{ from: "nextjs", to: "tailwind", strength: 5 },
	{ from: "react", to: "module-federation", strength: 4 },
	{ from: "nextjs", to: "wcag", strength: 4 },
	{ from: "react", to: "wcag", strength: 4 },

	// Backend & APIs
	{ from: "nodejs-express", to: "nestjs", strength: 5 },
	{ from: "nodejs-express", to: "rest-apis", strength: 5 },
	{ from: "nestjs", to: "rest-apis", strength: 4 },
	{ from: "nestjs", to: "grpc", strength: 5 },
	{ from: "nodejs-express", to: "grpc", strength: 3 },
	{ from: "messaging", to: "nestjs", strength: 4 },
	{ from: "messaging", to: "rest-apis", strength: 3 },

	// AI & LLM
	{ from: "gemini-vertex", to: "structured-tool-calling", strength: 5 },
	{ from: "gemini-vertex", to: "prompt-engineering", strength: 4 },
	{ from: "gemini-vertex", to: "rag", strength: 3 },
	{ from: "structured-tool-calling", to: "ai-agents-mcp", strength: 5 },
	{ from: "structured-tool-calling", to: "prompt-engineering", strength: 4 },
	{ from: "structured-tool-calling", to: "rag", strength: 3 },
	{ from: "ai-agents-mcp", to: "rag", strength: 3 },
	{ from: "ai-agents-mcp", to: "llm-evals", strength: 4 },
	{ from: "rag", to: "prompt-engineering", strength: 3 },
	{ from: "prompt-engineering", to: "llm-evals", strength: 4 },

	// Data, Cloud & DevOps
	{ from: "postgresql", to: "bigquery", strength: 3 },
	{ from: "postgresql", to: "redis", strength: 4 },
	{ from: "postgresql", to: "docker", strength: 3 },
	{ from: "docker", to: "kubernetes", strength: 5 },
	{ from: "docker", to: "cicd", strength: 4 },
	{ from: "kubernetes", to: "gcp", strength: 5 },
	{ from: "kubernetes", to: "aws", strength: 5 },
	{ from: "gcp", to: "bigquery", strength: 5 },
	{ from: "gcp", to: "terraform", strength: 4 },
	{ from: "gcp", to: "cicd", strength: 5 },
	{ from: "aws", to: "cicd", strength: 4 },
	{ from: "terraform", to: "cicd", strength: 4 },

	// Testing & Observability
	{ from: "jest-vitest", to: "e2e-testing", strength: 4 },
	{ from: "jest-vitest", to: "observability", strength: 2 },
	{ from: "e2e-testing", to: "observability", strength: 3 },

	// Cross-group relationships used by related-node lookups
	{ from: "typescript", to: "react", strength: 5 },
	{ from: "typescript", to: "nextjs", strength: 5 },
	{ from: "typescript", to: "nodejs-express", strength: 5 },
	{ from: "javascript", to: "react", strength: 5 },
	{ from: "javascript", to: "nodejs-express", strength: 4 },
	{ from: "golang", to: "grpc", strength: 5 },
	{ from: "golang", to: "docker", strength: 4 },
	{ from: "sql", to: "postgresql", strength: 5 },
	{ from: "sql", to: "bigquery", strength: 4 },
	{ from: "react", to: "jest-vitest", strength: 4 },
	{ from: "nextjs", to: "nodejs-express", strength: 4 },
	{ from: "module-federation", to: "cicd", strength: 3 },
	{ from: "nodejs-express", to: "postgresql", strength: 5 },
	{ from: "nodejs-express", to: "redis", strength: 4 },
	{ from: "nestjs", to: "postgresql", strength: 5 },
	{ from: "messaging", to: "gcp", strength: 4 },
	{ from: "grpc", to: "kubernetes", strength: 3 },
	{ from: "ai-agents-mcp", to: "rest-apis", strength: 3 },
	{ from: "gcp", to: "gemini-vertex", strength: 5 },
	{ from: "bigquery", to: "gemini-vertex", strength: 4 },
	{ from: "cicd", to: "e2e-testing", strength: 4 },
	{ from: "kubernetes", to: "observability", strength: 4 },
];

// Get nodes by category
export function getNodesByCategory(category: TechCategory): TechNode[] {
	return techNodes.filter((node) => node.category === category);
}

// Get connections for a node
export function getConnectionsForNode(nodeId: string): TechConnection[] {
	return techConnections.filter((conn) => conn.from === nodeId || conn.to === nodeId);
}

// Get related nodes
export function getRelatedNodes(nodeId: string): TechNode[] {
	const connections = getConnectionsForNode(nodeId);
	const relatedIds = connections.map((conn) => (conn.from === nodeId ? conn.to : conn.from));
	return techNodes.filter((node) => relatedIds.includes(node.id));
}
