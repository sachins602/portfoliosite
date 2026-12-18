"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";
import { useScrollTrigger } from "~/hooks/use-anime";
import { easing, prefersReducedMotion, timing } from "~/lib/animations";
import anime from "~/lib/anime";
import { currentFocus, snapshotFacts } from "~/lib/data/focus";

export function FocusPanel() {
	const containerRef = useScrollTrigger<HTMLDivElement>((element) => {
		if (prefersReducedMotion()) return;

		anime({
			targets: element,
			opacity: [0, 1],
			translateY: [24, 0],
			duration: timing.normal,
			easing: easing.easeOut,
		});
	});

	return (
		<div
			className="relative overflow-hidden rounded-2xl border border-(--border) bg-(--bg-secondary)"
			ref={containerRef}
			style={{ opacity: prefersReducedMotion() ? 1 : 0 }}
		>
			{/* Subtle ambient accents */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full bg-indigo-500/15 blur-3xl"
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(148,163,184,0.12)_1px,transparent_0)] opacity-40 [background-size:22px_22px]"
			/>

			<div className="relative grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.35fr)]">
				{/* At a glance */}
				<div className="border-(--border) border-b p-6 md:p-8 lg:border-r lg:border-b-0">
					<div className="mb-6 flex items-center gap-2.5">
						<span className="relative flex h-2.5 w-2.5">
							<span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
							<span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
						</span>
						<h3 className="font-semibold text-xl">Snapshot</h3>
						<span className="ml-auto font-mono text-(--text-secondary) text-xs">now.md</span>
					</div>

					<dl className="grid grid-cols-2 gap-x-5 gap-y-6">
						{snapshotFacts.map((fact) => (
							<div key={fact.label}>
								<dt className="mb-1.5 font-medium text-(--text-secondary) text-[11px] uppercase tracking-wider">
									{fact.label}
								</dt>
								<dd className="font-semibold text-(--text-primary) text-base leading-snug">{fact.value}</dd>
								<dd className="mt-1 text-(--text-secondary) text-xs leading-relaxed">{fact.detail}</dd>
							</div>
						))}
					</dl>
				</div>

				{/* Current focus */}
				<div className="p-6 md:p-8">
					<div className="mb-4 flex items-center gap-2">
						<Sparkles className="h-4 w-4 text-(--accent)" />
						<h3 className="font-semibold text-(--text-secondary) text-xs uppercase tracking-wider">Current focus</h3>
					</div>

					<ol className="space-y-1.5">
						{currentFocus.map((item, index) => (
							<li
								className="group flex gap-4 rounded-xl border border-transparent p-3 transition-colors hover:border-(--border) hover:bg-(--bg-primary)/70"
								key={item.title}
							>
								<span className="pt-0.5 font-mono text-(--accent) text-xs">0{index + 1}</span>
								<div className="min-w-0 flex-1">
									<div className="mb-1 flex flex-wrap items-center gap-2">
										<h4 className="font-semibold text-(--text-primary)">{item.title}</h4>
										<span className="rounded-full border border-(--accent)/25 bg-(--accent)/10 px-2 py-0.5 font-medium text-(--accent) text-[11px]">
											{item.tag}
										</span>
									</div>
									<p className="text-(--text-secondary) text-sm leading-relaxed">{item.description}</p>
									{item.href && item.linkLabel && (
										<a
											className="mt-2 inline-flex items-center gap-1 font-medium text-(--accent) text-sm transition-colors hover:text-(--accent-hover)"
											href={item.href}
											rel="noopener noreferrer"
											target="_blank"
										>
											{item.linkLabel}
											<ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
										</a>
									)}
								</div>
							</li>
						))}
					</ol>
				</div>
			</div>
		</div>
	);
}
