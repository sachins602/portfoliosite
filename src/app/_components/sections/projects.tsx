"use client";

import { ArrowUpRight, Github } from "lucide-react";
import { useEffect, useState } from "react";
import { useScrollTrigger } from "~/hooks/use-anime";
import { useProjects } from "~/hooks/use-projects";
import { easing, prefersReducedMotion, timing } from "~/lib/animations";
import anime from "~/lib/anime";
import { GITHUB_PROFILE_URL } from "~/lib/data/curated-projects";
import { ProjectFilter } from "../features/project-filter";
import { ProjectSearch } from "../features/project-search";
import { GhostText } from "../ui/ghost-text";
import { ProjectCard } from "../ui/project-card";
import { Section } from "../ui/section";

const INITIAL_DISPLAY_COUNT = 12;
const LOAD_MORE_COUNT = 12;

export function Projects() {
	const [searchQuery, setSearchQuery] = useState("");
	const [filters, setFilters] = useState<{
		languages: string[];
		tags: string[];
		years: number[];
	}>({
		languages: [],
		tags: [],
		years: [],
	});
	const [displayCount, setDisplayCount] = useState(INITIAL_DISPLAY_COUNT);

	const sectionRef = useScrollTrigger<HTMLElement>((element) => {
		if (prefersReducedMotion()) return;

		const title = element.querySelector(".section-title");
		if (title) {
			anime({
				targets: title,
				opacity: [0, 1],
				translateY: [-20, 0],
				duration: timing.normal,
				easing: easing.easeOut,
			});
		}
	});

	const { data: projects, isLoading, error } = useProjects();

	// Filter projects
	const filteredProjects = projects
		? projects.filter((project) => {
				// Search filter
				if (searchQuery) {
					const query = searchQuery.toLowerCase();
					const matchesSearch =
						project.name.toLowerCase().includes(query) ||
						project.description.toLowerCase().includes(query) ||
						project.topics.some((topic) => topic.toLowerCase().includes(query));
					if (!matchesSearch) return false;
				}

				// Language filter
				if (filters.languages.length > 0) {
					if (!filters.languages.includes(project.language)) return false;
				}

				// Tag filter
				if (filters.tags.length > 0) {
					const hasMatchingTag = filters.tags.some((tag) => project.topics.includes(tag));
					if (!hasMatchingTag) return false;
				}

				// Year filter
				if (filters.years.length > 0) {
					const projectYear = new Date(project.updated_at).getFullYear();
					if (!filters.years.includes(projectYear)) return false;
				}

				return true;
			})
		: [];

	// Reset display count when filters change
	// biome-ignore lint/correctness/useExhaustiveDependencies: We need to reset when searchQuery or filters change
	useEffect(() => {
		setDisplayCount(INITIAL_DISPLAY_COUNT);
	}, [searchQuery, filters]);

	// Get projects to display (paginated)
	const displayedProjects = filteredProjects.slice(0, displayCount);

	const hasMore = filteredProjects.length > displayCount;

	const handleLoadMore = () => {
		setDisplayCount((prev) => prev + LOAD_MORE_COUNT);
	};

	// Animate project cards on filter change or load more
	useEffect(() => {
		if (prefersReducedMotion() || !projects) return;

		const cards = document.querySelectorAll(".project-card");
		for (const [index, card] of cards.entries()) {
			const isVisible = displayedProjects.some(
				(p) => p.id === Number.parseInt(card.getAttribute("data-project-id") ?? "0", 10),
			);

			if (isVisible) {
				anime({
					targets: card,
					opacity: [0, 1],
					scale: [0.9, 1],
					translateY: [20, 0],
					delay: index * 50,
					duration: timing.normal,
					easing: easing.easeOut,
				});
			} else {
				anime({
					targets: card,
					opacity: [1, 0],
					scale: [1, 0.9],
					duration: timing.fast,
					easing: easing.easeOut,
				});
			}
		}
	}, [displayedProjects, projects]);

	return (
		<Section className="bg-(--bg-primary) md:py-32" id="projects" ref={sectionRef}>
			<h2
				className="section-title mb-16 text-center font-bold text-4xl md:text-5xl"
				style={{ opacity: prefersReducedMotion() ? 1 : 0 }}
			>
				<GhostText offsetDistance={6}>Projects</GhostText>
			</h2>

			{!isLoading && projects && projects.length > 0 && (
				<>
					<ProjectSearch onSearchChange={setSearchQuery} />
					<ProjectFilter activeFilters={filters} onFiltersChange={setFilters} projects={projects} />
				</>
			)}

			{isLoading && (
				<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
					{Array.from({ length: 6 }).map((_, i) => (
						<div
							className="animate-pulse rounded-lg border border-(--border) bg-(--bg-secondary) p-6"
							key={`project-skeleton-${i + Math.random()}`}
						>
							<div className="mb-4 h-6 rounded bg-(--border)" />
							<div className="mb-2 h-4 rounded bg-(--border)" />
							<div className="h-4 w-3/4 rounded bg-(--border)" />
						</div>
					))}
				</div>
			)}

			{error && (
				<div className="text-center text-(--text-secondary)">
					<p>Failed to load projects. Please try again later.</p>
				</div>
			)}

			{displayedProjects && displayedProjects.length > 0 && (
				<>
					<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
						{displayedProjects.map((project, index) => (
							<div className="project-card" data-project-id={project.id} key={project.id}>
								<ProjectCard index={index} project={project} />
							</div>
						))}
					</div>

					{hasMore && (
						<div className="mt-12 flex flex-col items-center gap-4">
							<p className="text-(--text-secondary) text-sm">
								Showing {displayedProjects.length} of {filteredProjects.length} projects
							</p>
							<button
								className="rounded-lg border border-(--accent) bg-(--accent)/10 px-6 py-3 font-semibold text-(--accent) transition-all duration-300 hover:bg-(--accent)/20 hover:shadow-lg"
								onClick={handleLoadMore}
								type="button"
							>
								Load More Projects
							</button>
						</div>
					)}

					{!hasMore && filteredProjects.length > INITIAL_DISPLAY_COUNT && (
						<div className="mt-8 text-center">
							<p className="text-(--text-secondary) text-sm">Showing all {filteredProjects.length} projects</p>
						</div>
					)}
				</>
			)}

			{!isLoading && !error && projects && projects.length > 0 && filteredProjects.length === 0 && (
				<div className="text-center text-(--text-secondary)">
					<p className="mb-4 text-lg">No projects match your filters.</p>
					<p className="text-sm">Try adjusting your search or filters.</p>
				</div>
			)}

			{!isLoading && !error && (!projects || projects.length === 0) && (
				<div className="text-center text-(--text-secondary)">
					<p>No projects found.</p>
				</div>
			)}

			{!isLoading && !error && projects && projects.length > 0 && (
				<div className="mt-10 flex justify-center">
					<a
						className="group inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--bg-secondary) px-5 py-2.5 font-medium text-(--text-secondary) text-sm transition-all hover:border-(--accent) hover:text-(--accent)"
						href={GITHUB_PROFILE_URL}
						rel="noopener noreferrer"
						target="_blank"
					>
						<Github className="h-4 w-4" />
						More projects on GitHub
						<ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
					</a>
				</div>
			)}
		</Section>
	);
}
