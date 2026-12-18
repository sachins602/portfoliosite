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
	image: string;
	imageAlt: string;
}

export interface CuratedProject {
	/** Lowercase repo name used to match live GitHub data and locate the cover image. */
	slug: string;
	repoName: string;
	displayName: string;
	description: string;
	language: string;
	homepage: string | null;
	topics: string[];
	image: string;
	imageAlt: string;
	fallbackId: number;
	fallbackStars: number;
	fallbackForks: number;
	fallbackUpdatedAt: string;
}

export const GITHUB_PROFILE_URL = "https://github.com/sachins602";

/**
 * Hand-picked projects shown on the portfolio. The order here is the display order.
 * Live GitHub data (stars, forks, links, language, last update) is merged on top
 * of this metadata in `fetchGitHubRepos`; `fallbackProjects` is built from the
 * same list if the GitHub API is unavailable.
 */
export const curatedProjects: CuratedProject[] = [
	{
		slug: "portfoliosite",
		repoName: "portfoliosite",
		displayName: "Portfolio Website",
		description:
			"Personal portfolio built with Next.js 16, React 19, TypeScript, Tailwind CSS, tRPC, Drizzle ORM and anime.js.",
		language: "TypeScript",
		homepage: "https://www.sachinsapkota.com",
		topics: ["nextjs", "react", "typescript", "trpc", "drizzle", "portfolio"],
		image: "/projects/portfoliosite.webp",
		imageAlt: "Illustration of a miniature browser window and terminal for the Portfolio Website project",
		fallbackId: 1131504078,
		fallbackStars: 0,
		fallbackForks: 0,
		fallbackUpdatedAt: "2026-01-12T08:25:05Z",
	},
	{
		slug: "builders",
		repoName: "builders",
		displayName: "Our Missing Middle",
		description:
			"A community platform for 'Our Missing Middle' housing: map-based exploration of Toronto properties, community responses and AI-assisted chat built with Next.js, tRPC, Prisma, Leaflet and OpenAI.",
		language: "TypeScript",
		homepage: "https://missingmiddle.vercel.app",
		topics: ["nextjs", "typescript", "trpc", "prisma", "leaflet", "openai"],
		image: "/projects/builders.webp",
		imageAlt:
			"Illustration of a stylized city map with housing blocks, map pins and a chat bubble for Our Missing Middle",
		fallbackId: 990773803,
		fallbackStars: 0,
		fallbackForks: 0,
		fallbackUpdatedAt: "2025-08-19T19:12:49Z",
	},
	{
		slug: "storeit",
		repoName: "storeit",
		displayName: "StoreIt",
		description:
			"A platform for storing and sharing items, with map-based discovery, listings, and authentication built with Next.js, tRPC, Drizzle ORM and Leaflet.",
		language: "TypeScript",
		homepage: "https://storeit-beige-one.vercel.app",
		topics: ["nextjs", "typescript", "trpc", "drizzle", "leaflet", "marketplace"],
		image: "/projects/storeit.webp",
		imageAlt: "Illustration of a folded map with location pins and stacked storage boxes for StoreIt",
		fallbackId: 1007241120,
		fallbackStars: 0,
		fallbackForks: 0,
		fallbackUpdatedAt: "2025-07-29T20:39:38Z",
	},
	{
		slug: "gallery",
		repoName: "gallery",
		displayName: "Gallery",
		description:
			"An image gallery web app with UploadThing uploads, modal image previews and a Drizzle ORM/PostgreSQL backend.",
		language: "TypeScript",
		homepage: "https://gallery-tau-two.vercel.app",
		topics: ["nextjs", "typescript", "drizzle", "uploadthing", "gallery"],
		image: "/projects/gallery.webp",
		imageAlt: "Illustration of layered floating photo frames with an upload arrow for Gallery",
		fallbackId: 811528476,
		fallbackStars: 0,
		fallbackForks: 0,
		fallbackUpdatedAt: "2025-02-15T06:34:32Z",
	},
	{
		slug: "fileshare",
		repoName: "fileshare",
		displayName: "FileShare",
		description:
			"A simple file-sharing app for sending files quickly between friends and devices, built with Next.js, tRPC and Drizzle ORM.",
		language: "TypeScript",
		homepage: null,
		topics: ["nextjs", "typescript", "trpc", "drizzle", "filesharing"],
		image: "/projects/fileshare.webp",
		imageAlt: "Illustration of a laptop and phone passing a glowing file between each other for FileShare",
		fallbackId: 929696473,
		fallbackStars: 0,
		fallbackForks: 0,
		fallbackUpdatedAt: "2025-02-09T18:29:51Z",
	},
	{
		slug: "surveyor",
		repoName: "surveyor",
		displayName: "Surveyor",
		description: "A survey creation and response app built with Next.js, tRPC, Prisma, NextAuth and React Hook Form.",
		language: "TypeScript",
		homepage: "https://surveyor-ten.vercel.app",
		topics: ["nextjs", "typescript", "trpc", "prisma", "survey"],
		image: "/projects/surveyor.webp",
		imageAlt: "Illustration of stacked survey cards with checkboxes and progress bars for Surveyor",
		fallbackId: 702579985,
		fallbackStars: 0,
		fallbackForks: 0,
		fallbackUpdatedAt: "2023-10-09T15:36:58Z",
	},
	{
		slug: "crypto-watch",
		repoName: "crypto-watch",
		displayName: "Crypto Watch",
		description: "A Go app that fetches market data from the Binance API and analyzes it.",
		language: "Go",
		homepage: null,
		topics: ["golang", "binance", "api", "crypto"],
		image: "/projects/crypto-watch.webp",
		imageAlt: "Illustration of glowing candlestick chart bars and a radar dial for Crypto Watch",
		fallbackId: 518875257,
		fallbackStars: 0,
		fallbackForks: 0,
		fallbackUpdatedAt: "2025-02-15T06:42:34Z",
	},
	{
		slug: "split-geojson",
		repoName: "split-geojson",
		displayName: "Split GeoJSON",
		description: "A Go CLI tool that splits large GeoJSON files into smaller chunks in a json output folder.",
		language: "Go",
		homepage: null,
		topics: ["golang", "geojson", "cli"],
		image: "/projects/split-geojson.webp",
		imageAlt: "Illustration of a map polygon splitting into smaller tiles with JSON braces for Split GeoJSON",
		fallbackId: 997726085,
		fallbackStars: 0,
		fallbackForks: 0,
		fallbackUpdatedAt: "2025-06-07T03:56:18Z",
	},
	{
		slug: "knockout-game",
		repoName: "Knockout-Game",
		displayName: "Knockout Game",
		description:
			"A Unity game where the player is a ball on a floating platform trying to knock enemy balls off the edge.",
		language: "C#",
		homepage: null,
		topics: ["unity", "csharp", "game"],
		image: "/projects/knockout-game.webp",
		imageAlt: "Illustration of glossy colorful spheres bouncing on a floating arena for Knockout Game",
		fallbackId: 292824270,
		fallbackStars: 0,
		fallbackForks: 0,
		fallbackUpdatedAt: "2025-06-11T05:47:23Z",
	},
	{
		slug: "pokemon-battle",
		repoName: "pokemon-battle",
		displayName: "Pokemon Battle",
		description: "A simple Pokemon battle game built with Next.js, tRPC, TypeScript and Prisma.",
		language: "TypeScript",
		homepage: "https://pokemon-battle-alpha.vercel.app",
		topics: ["nextjs", "typescript", "trpc", "prisma", "game"],
		image: "/projects/pokemon-battle.webp",
		imageAlt: "Illustration of collectible battle cards with flame and lightning energy orbs for Pokemon Battle",
		fallbackId: 516378086,
		fallbackStars: 0,
		fallbackForks: 0,
		fallbackUpdatedAt: "2022-08-01T05:32:24Z",
	},
];
