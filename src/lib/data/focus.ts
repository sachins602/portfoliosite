export interface SnapshotFact {
	label: string;
	value: string;
	detail: string;
}

export interface FocusItem {
	title: string;
	tag: string;
	description: string;
	href?: string;
	linkLabel?: string;
}

export const snapshotFacts: SnapshotFact[] = [
	{
		label: "Experience",
		value: "5+ years",
		detail: "Full-stack product engineering",
	},
	{
		label: "Domains",
		value: "3 industries",
		detail: "Telematics · fintech · e-commerce",
	},
	{
		label: "Core stack",
		value: "Next.js + Go",
		detail: "PostgreSQL, BigQuery, Kubernetes",
	},
	{
		label: "Currently",
		value: "Gemini on Vertex AI",
		detail: "LLM features for analytics",
	},
];

export const currentFocus: FocusItem[] = [
	{
		title: "LLM-powered analytics",
		tag: "Geotab",
		description:
			"Turning planners' plain-language questions into validated report filters and short summaries with Gemini on Vertex AI, structured outputs, and safe fallbacks.",
	},
	{
		title: "End-to-end delivery",
		tag: "How I build",
		description:
			"Next.js analytics dashboards backed by Go and NestJS services, Pub/Sub exports, and Kubernetes releases on GCP.",
	},
	{
		title: "This portfolio",
		tag: "Side project",
		description:
			"A living playground for Next.js 16, React 19, tRPC, and Drizzle — from the interactive terminal to the skills explorer.",
		href: "https://github.com/sachins602/portfoliosite",
		linkLabel: "View source",
	},
];
