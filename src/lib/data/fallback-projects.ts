import { curatedProjects, GITHUB_PROFILE_URL, type Project } from "./curated-projects";

export type { Project } from "./curated-projects";

/**
 * Offline/local fallback versions of the curated projects. Built from the same
 * metadata used by the live GitHub feed so cards look identical when GitHub is
 * unreachable.
 */
export const fallbackProjects: Project[] = curatedProjects.map((project) => ({
	id: project.fallbackId,
	name: project.displayName,
	description: project.description,
	language: project.language,
	stargazers_count: project.fallbackStars,
	forks_count: project.fallbackForks,
	html_url: `${GITHUB_PROFILE_URL}/${project.repoName}`,
	homepage: project.homepage,
	topics: project.topics,
	updated_at: project.fallbackUpdatedAt,
	image: project.image,
	imageAlt: project.imageAlt,
}));
