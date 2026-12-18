"use client";

import { useScrollTrigger } from "~/hooks/use-anime";
import { easing, prefersReducedMotion, timing } from "~/lib/animations";
import anime from "~/lib/anime";
import { getNodesByCategory, techCategories } from "~/lib/data/tech-stack";

export function SkillsGrid() {
	const containerRef = useScrollTrigger<HTMLDivElement>((element) => {
		if (prefersReducedMotion()) {
			element.style.opacity = "1";
			return;
		}

		const items = element.querySelectorAll(".skill-item");
		anime({
			targets: items,
			opacity: [0, 1],
			translateY: [20, 0],
			scale: [0.9, 1],
			delay: anime.stagger(20),
			duration: timing.normal,
			easing: easing.elasticOut,
		});
	});

	return (
		<div className="space-y-5" ref={containerRef}>
			{techCategories.map((category) => {
				const skills = getNodesByCategory(category);
				return (
					<div key={category}>
						<h4 className="mb-2 font-semibold text-(--text-secondary) text-xs uppercase tracking-wider">{category}</h4>
						<div className="flex flex-wrap gap-2">
							{skills.map((skill) => {
								const Icon = skill.icon;
								return (
									<div
										className="skill-item group inline-flex cursor-default items-center gap-1.5 rounded-lg border border-(--border) bg-(--bg-secondary) px-3 py-2 font-medium text-sm transition-colors hover:border-(--accent)"
										key={skill.id}
										style={{
											opacity: prefersReducedMotion() ? 1 : 0,
										}}
									>
										<Icon className="h-4 w-4 shrink-0 text-(--accent) transition-transform group-hover:scale-110" />
										<span>{skill.name}</span>
									</div>
								);
							})}
						</div>
					</div>
				);
			})}
		</div>
	);
}
