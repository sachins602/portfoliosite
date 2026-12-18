export interface Experience {
	id: string;
	title: string;
	company: string;
	location: string;
	startDate: string;
	endDate: string | null; // null means "Present"
	bullets: string[];
	technologies: string[];
}

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Formats a `YYYY-MM` date as `Mon YYYY`, with `null` formatted as "Present". */
export function formatExperienceDate(date: string | null): string {
	if (!date) return "Present";
	const [year, month] = date.split("-");
	if (!year || !month) return "Present";
	const monthIndex = Number.parseInt(month, 10) - 1;
	const monthName = MONTH_NAMES[monthIndex];
	if (!monthName) return "Present";
	return `${monthName} ${year}`;
}

export const experiences: Experience[] = [
	{
		id: "1",
		title: "Full Stack Developer",
		company: "Geotab",
		location: "Toronto, ON",
		startDate: "2026-01",
		endDate: null, // Present
		bullets: [
			"Build Next.js App Router pages with server-side rendering (SSR) and React/TypeScript components for stop and corridor analytics dashboards used by transit-agency planners, meeting WCAG 2.2 accessibility standards.",
			"Developed Golang REST APIs that aggregate trip and stop data in BigQuery, adding cursor pagination and partition-aware queries that more than halved p95 latency (3.8 s to 1.6 s) on filtered planner reports.",
			"Created a NestJS export service that processes CSV report jobs asynchronously through Google Pub/Sub and tracks job status in PostgreSQL, so analysts download 1M+ row reports without timeouts.",
			"Integrated Gemini through Vertex AI to turn planners' plain-language questions into validated report filters and short summaries, using JSON Schema structured outputs and fallbacks for out-of-scope questions.",
			"Raised frontend test coverage from about 50% to nearly 80% with Jest unit tests, Playwright E2E tests and Storybook, using AI coding agents (Claude Code, Cursor) to draft edge-case tests.",
			"Ship releases through GitLab CI/CD to GKE on GCP as Docker images, with Terraform (IaC) managed environments and Cloud Monitoring alerts on release errors.",
		],
		technologies: [
			"Next.js",
			"React",
			"TypeScript",
			"Golang",
			"BigQuery",
			"NestJS",
			"Google Pub/Sub",
			"PostgreSQL",
			"Gemini",
			"Vertex AI",
			"Jest",
			"Playwright",
			"Storybook",
			"GKE",
			"Terraform",
			"GitLab CI/CD",
		],
	},
	{
		id: "2",
		title: "Software Engineer (Full Stack)",
		company: "Razorpay",
		location: "India",
		startDate: "2021-05",
		endDate: "2023-11",
		bullets: [
			"Delivered React/TypeScript screens for RazorpayX vendor payments and bulk payouts, including role-based (RBAC) approval flows and payout status tables built on the Blade design system.",
			"Engineered a Golang service that validates bulk payout files of up to 50K rows, exposing gRPC APIs, storing batches in MySQL and publishing payout events to Apache Kafka.",
			"Migrated the vendor-payments module to a Webpack Module Federation micro-frontend with senior engineers, connecting Redux Toolkit state to payout APIs and cutting build time from about 11 minutes to 4.",
			"Hardened payout retries with Redis-backed idempotency keys and added Prometheus/Grafana alerting on Amazon EKS (Kubernetes), making failed payout batches far quicker to diagnose.",
			"Automated payout approval and retry flows with Cypress end-to-end tests in GitHub Actions, catching UI regressions before weekly dashboard releases.",
		],
		technologies: [
			"React",
			"TypeScript",
			"Redux Toolkit",
			"Golang",
			"gRPC",
			"MySQL",
			"Kafka",
			"Redis",
			"Webpack Module Federation",
			"Prometheus",
			"Grafana",
			"Kubernetes",
			"AWS EKS",
			"Cypress",
			"GitHub Actions",
		],
	},
	{
		id: "3",
		title: "Full Stack Developer",
		company: "Meesho",
		location: "India",
		startDate: "2019-10",
		endDate: "2021-04",
		bullets: [
			"Implemented responsive React and Redux pages for the supplier panel's catalog, inventory and order workflows, partnering with product and design on mobile-first flows for first-time online sellers.",
			"Streamlined page loads with Node.js/Express.js aggregation endpoints over Java catalog and order microservices, replacing several browser calls per page with one lighter request for low-bandwidth sellers.",
			"Validated bulk catalog uploads with Jest-tested rules that flagged missing images, prices and GST details, reducing catalog rejections and related seller support tickets.",
			"Tuned MySQL queries and composite indexes for order listings and cached dashboard counts in Redis, bringing load time for high-volume sellers from 2.4 s to under 1 s.",
			"Released weekly supplier panel builds through Jenkins CI/CD in an Agile/Scrum team, with QA sign-off, regression checks and rollback plans ahead of festive-sale traffic peaks.",
		],
		technologies: ["React", "Redux", "Node.js", "Express.js", "Jest", "MySQL", "Redis", "Jenkins", "Agile/Scrum"],
	},
];
