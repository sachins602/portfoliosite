import { env } from "~/env";
import { curatedProjects, type Project } from "~/lib/data/curated-projects";

export interface GitHubRepo {
	id: number;
	name: string;
	description: string | null;
	language: string | null;
	stargazers_count: number;
	forks_count: number;
	html_url: string;
	homepage: string | null;
	topics: string[];
	updated_at: string;
	fork: boolean;
	size: number;
}

/**
 * Fetches the user's GitHub repositories and returns only the curated showcase
 * projects, with curated descriptions/topics/artwork merged with live stats.
 */
export async function fetchGitHubRepos(): Promise<Project[]> {
	try {
		const headers: HeadersInit = {
			Accept: "application/vnd.github.v3+json",
		};

		if (env.GITHUB_TOKEN) {
			headers.Authorization = `token ${env.GITHUB_TOKEN}`;
		}

		const response = await fetch(`https://api.github.com/users/${env.GITHUB_USERNAME}/repos?sort=updated&per_page=100`, {
			headers,
			next: { revalidate: 86400 }, // Cache for 1 day
		});

		if (!response.ok) {
			throw new Error(`GitHub API error: ${response.status}`);
		}

		const repos: GitHubRepo[] = await response.json();
		const reposBySlug = new Map(repos.map((repo) => [repo.name.toLowerCase(), repo]));

		return curatedProjects.flatMap((curated) => {
			const repo = reposBySlug.get(curated.slug);
			if (!repo) return [];

			return [
				{
					id: repo.id,
					name: curated.displayName,
					description: curated.description || repo.description || "",
					language: repo.language ?? curated.language,
					stargazers_count: repo.stargazers_count,
					forks_count: repo.forks_count,
					html_url: repo.html_url,
					homepage: curated.homepage ?? (repo.homepage || null),
					topics: curated.topics.length > 0 ? curated.topics : repo.topics,
					updated_at: repo.updated_at,
					image: curated.image,
					imageAlt: curated.imageAlt,
				},
			];
		});
	} catch (error) {
		console.error("Error fetching GitHub repos:", error);
		throw error;
	}
}
