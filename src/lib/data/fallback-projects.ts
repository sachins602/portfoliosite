export interface Project {
	id: number;
	name: string;
	description: string;
	language: string;
	stargazers_count: number;
	forks_count: number;
	html_url: string;
	homepage: string | null;
	topics: string[];
	updated_at: string;
	image?: string;
}

export const fallbackProjects: Project[] = [
	{
		id: 1131504078,
		name: "Portfolio Website",
		description:
			"Personal portfolio built with Next.js 16, React 19, TypeScript, Tailwind CSS, tRPC, Drizzle ORM and anime.js.",
		language: "TypeScript",
		stargazers_count: 0,
		forks_count: 0,
		html_url: "https://github.com/sachins602/portfoliosite",
		homepage: "https://www.sachinsapkota.com",
		topics: ["nextjs", "react", "typescript", "trpc", "drizzle", "portfolio"],
		updated_at: "2026-01-12T08:25:05Z",
	},
	{
		id: 990773803,
		name: "builders",
		description:
			"A community platform for 'Our Missing Middle' housing: map-based exploration of Toronto properties, community responses and AI-assisted chat built with Next.js, tRPC, Prisma, Leaflet and OpenAI.",
		language: "TypeScript",
		stargazers_count: 0,
		forks_count: 0,
		html_url: "https://github.com/sachins602/builders",
		homepage: "https://missingmiddle.vercel.app",
		topics: ["nextjs", "typescript", "trpc", "prisma", "leaflet", "openai"],
		updated_at: "2025-08-19T19:12:49Z",
	},
	{
		id: 1007241120,
		name: "StoreIt",
		description:
			"A platform for storing and sharing items, with map-based discovery, listings, and authentication built with Next.js, tRPC, Drizzle ORM and Leaflet.",
		language: "TypeScript",
		stargazers_count: 0,
		forks_count: 0,
		html_url: "https://github.com/sachins602/storeit",
		homepage: "https://storeit-beige-one.vercel.app",
		topics: ["nextjs", "typescript", "trpc", "drizzle", "leaflet", "marketplace"],
		updated_at: "2025-07-29T20:39:38Z",
	},
	{
		id: 811528476,
		name: "Gallery",
		description:
			"An image gallery web app with UploadThing uploads, modal image previews and a Drizzle ORM/PostgreSQL backend.",
		language: "TypeScript",
		stargazers_count: 0,
		forks_count: 0,
		html_url: "https://github.com/sachins602/gallery",
		homepage: "https://gallery-tau-two.vercel.app",
		topics: ["nextjs", "typescript", "drizzle", "uploadthing", "gallery"],
		updated_at: "2025-02-15T06:34:32Z",
	},
	{
		id: 929696473,
		name: "FileShare",
		description:
			"A simple file-sharing app for sending files quickly between friends and devices, built with Next.js, tRPC and Drizzle ORM.",
		language: "TypeScript",
		stargazers_count: 0,
		forks_count: 0,
		html_url: "https://github.com/sachins602/fileshare",
		homepage: null,
		topics: ["nextjs", "typescript", "trpc", "drizzle", "filesharing"],
		updated_at: "2025-02-09T18:29:51Z",
	},
	{
		id: 702579985,
		name: "Surveyor",
		description: "A survey creation and response app built with Next.js, tRPC, Prisma, NextAuth and React Hook Form.",
		language: "TypeScript",
		stargazers_count: 0,
		forks_count: 0,
		html_url: "https://github.com/sachins602/surveyor",
		homepage: "https://surveyor-ten.vercel.app",
		topics: ["nextjs", "typescript", "trpc", "prisma", "survey"],
		updated_at: "2023-10-09T15:36:58Z",
	},
	{
		id: 518875257,
		name: "Crypto Watch",
		description: "A Go app that fetches market data from the Binance API and analyzes it.",
		language: "Go",
		stargazers_count: 0,
		forks_count: 0,
		html_url: "https://github.com/sachins602/crypto-watch",
		homepage: null,
		topics: ["golang", "binance", "api"],
		updated_at: "2025-02-15T06:42:34Z",
	},
	{
		id: 997726085,
		name: "Split GeoJSON",
		description: "A Go CLI tool that splits large GeoJSON files into smaller chunks in a json output folder.",
		language: "Go",
		stargazers_count: 0,
		forks_count: 0,
		html_url: "https://github.com/sachins602/split-geojson",
		homepage: null,
		topics: ["golang", "geojson", "cli"],
		updated_at: "2025-06-07T03:56:18Z",
	},
	{
		id: 292824270,
		name: "Knockout Game",
		description:
			"A Unity game where the player is a ball on a floating platform trying to knock enemy balls off the edge.",
		language: "C#",
		stargazers_count: 0,
		forks_count: 0,
		html_url: "https://github.com/sachins602/Knockout-Game",
		homepage: null,
		topics: ["unity", "csharp", "game"],
		updated_at: "2025-06-11T05:47:23Z",
	},
	{
		id: 516378086,
		name: "Pokemon Battle",
		description: "A simple Pokemon battle game built with Next.js, tRPC, TypeScript and Prisma.",
		language: "TypeScript",
		stargazers_count: 0,
		forks_count: 0,
		html_url: "https://github.com/sachins602/pokemon-battle",
		homepage: "https://pokemon-battle-alpha.vercel.app",
		topics: ["nextjs", "typescript", "trpc", "prisma", "game"],
		updated_at: "2022-08-01T05:32:24Z",
	},
];
