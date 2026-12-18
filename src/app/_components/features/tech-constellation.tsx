"use client";

import { useEffect, useRef, useState } from "react";
import { easing, prefersReducedMotion, timing } from "~/lib/animations";
import anime from "~/lib/anime";
import {
	getNodesByCategory,
	type TechCategory,
	type TechNode,
	techCategories,
	techConnections,
} from "~/lib/data/tech-stack";
import { cn } from "~/lib/utils";

interface NodePosition {
	x: number;
	y: number;
}

const LABEL_MAX_CHARS = 12;

function wrapLabel(label: string): string[] {
	if (label.length <= LABEL_MAX_CHARS) return [label];

	const words = label.split(" ");
	const lines: string[] = [];
	let current = "";

	for (const word of words) {
		const candidate = current ? `${current} ${word}` : word;
		if (!current || candidate.length <= LABEL_MAX_CHARS) {
			current = candidate;
		} else {
			lines.push(current);
			current = word;
		}
	}
	if (current) lines.push(current);

	return lines.slice(0, 2);
}

export function TechConstellation() {
	const canvasRef = useRef<HTMLDivElement>(null);
	const [activeCategory, setActiveCategory] = useState<TechCategory>(techCategories[0]);
	const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
	const [nodePositions, setNodePositions] = useState<Map<string, NodePosition>>(new Map());
	const [hoveredNode, setHoveredNode] = useState<TechNode | null>(null);
	const [selectedNode, setSelectedNode] = useState<TechNode | null>(null);
	const lastAnimatedCategory = useRef<TechCategory | null>(null);

	const nodes = getNodesByCategory(activeCategory);

	// Track the available canvas size (responsive to layout/resize)
	useEffect(() => {
		const element = canvasRef.current;
		if (!element) return;

		const updateSize = () => {
			setCanvasSize({ width: element.clientWidth, height: element.clientHeight });
		};

		updateSize();
		const observer = new ResizeObserver(updateSize);
		observer.observe(element);
		return () => observer.disconnect();
	}, []);

	// Position the active cluster's nodes around an ellipse that fits the canvas
	useEffect(() => {
		if (!canvasSize.width || !canvasSize.height) return;

		const categoryNodes = getNodesByCategory(activeCategory);
		const count = categoryNodes.length;
		const positions = new Map<string, NodePosition>();

		const paddingX = Math.max(44, Math.min(76, canvasSize.width * 0.12));
		const paddingTop = 48;
		const paddingBottom = 84;
		const usableHeight = Math.max(160, canvasSize.height - paddingTop - paddingBottom);
		const centerX = canvasSize.width / 2;
		const centerY = paddingTop + usableHeight / 2;
		const maxRadiusX = Math.max(40, canvasSize.width / 2 - paddingX);
		const maxRadiusY = Math.max(40, usableHeight / 2);
		// Larger clusters use more of the available ellipse
		const scale = count <= 1 ? 0 : 0.68 + 0.32 * Math.min(1, count / 14);
		const radiusX = maxRadiusX * scale;
		const radiusY = maxRadiusY * scale;

		categoryNodes.forEach((node, index) => {
			if (count === 1) {
				positions.set(node.id, { x: centerX, y: centerY });
				return;
			}
			const angle = (2 * Math.PI * index) / count - Math.PI / 2;
			positions.set(node.id, {
				x: centerX + Math.cos(angle) * radiusX,
				y: centerY + Math.sin(angle) * radiusY,
			});
		});

		setNodePositions(positions);
	}, [activeCategory, canvasSize.width, canvasSize.height]);

	// Fade the cluster in when a category is selected (skip on resize)
	useEffect(() => {
		if (nodePositions.size === 0 || prefersReducedMotion()) return;
		if (lastAnimatedCategory.current === activeCategory) return;

		const elements = canvasRef.current?.querySelectorAll(".constellation-node");
		if (!elements || elements.length === 0) return;

		lastAnimatedCategory.current = activeCategory;
		anime({
			targets: elements,
			opacity: [0, 1],
			duration: timing.normal,
			delay: anime.stagger(30),
			easing: easing.easeOut,
		});
	}, [activeCategory, nodePositions]);

	const visibleIds = new Set(nodes.map((node) => node.id));
	const visibleConnections = techConnections.filter(
		(connection) => visibleIds.has(connection.from) && visibleIds.has(connection.to),
	);
	const focusedId = hoveredNode?.id ?? selectedNode?.id;
	const hoveredPosition = hoveredNode ? nodePositions.get(hoveredNode.id) : undefined;
	const tooltipWidth = 176;
	const tooltipLeft = hoveredPosition
		? Math.min(Math.max(hoveredPosition.x + 14, 8), Math.max(8, canvasSize.width - tooltipWidth - 8))
		: 0;
	const tooltipTop = hoveredPosition
		? Math.min(Math.max(hoveredPosition.y - 12, 8), Math.max(8, canvasSize.height - 96))
		: 0;

	const handleNodeClick = (node: TechNode) => {
		setSelectedNode((current) => (current?.id === node.id ? null : node));
	};

	const handleCategoryChange = (category: TechCategory) => {
		setActiveCategory(category);
		setSelectedNode(null);
		setHoveredNode(null);
	};

	return (
		<div className="relative w-full">
			<div className="flex h-[560px] w-full flex-col overflow-hidden rounded-lg border border-(--border) bg-(--bg-secondary)">
				{/* Cluster (category) tabs */}
				<div className="flex shrink-0 flex-wrap gap-1.5 border-(--border) border-b p-2">
					{techCategories.map((category) => {
						const isActive = category === activeCategory;
						return (
							<button
								aria-pressed={isActive}
								className={cn(
									"shrink-0 whitespace-nowrap rounded-md border px-2.5 py-1 font-medium text-xs transition-colors",
									isActive
										? "border-(--accent) bg-(--accent)/15 text-(--accent)"
										: "border-(--border) text-(--text-secondary) hover:border-(--accent) hover:text-(--accent)",
								)}
								key={category}
								onClick={() => handleCategoryChange(category)}
								type="button"
							>
								{category}
							</button>
						);
					})}
				</div>

				<div className="relative min-h-0 flex-1" ref={canvasRef}>
					<span className="pointer-events-none absolute top-3 left-3 z-10 text-(--text-secondary) text-xs">
						{activeCategory} · {nodes.length} skills
					</span>

					<svg
						aria-label={`${activeCategory} technology constellation visualization`}
						className="h-full w-full"
						role="img"
						viewBox={`0 0 ${Math.max(canvasSize.width, 1)} ${Math.max(canvasSize.height, 1)}`}
					>
						{/* Connection lines */}
						{visibleConnections.map((connection) => {
							const fromPos = nodePositions.get(connection.from);
							const toPos = nodePositions.get(connection.to);
							if (!fromPos || !toPos) return null;

							const isHighlighted = focusedId === connection.from || focusedId === connection.to;

							return (
								<line
									key={`${connection.from}-${connection.to}`}
									stroke="var(--accent)"
									strokeLinecap="round"
									strokeWidth={isHighlighted ? 3 : 1.5}
									style={{
										opacity: isHighlighted ? 1 : 0.3,
										transition: prefersReducedMotion() ? "none" : "opacity 0.2s, stroke-width 0.2s",
									}}
									x1={fromPos.x}
									x2={toPos.x}
									y1={fromPos.y}
									y2={toPos.y}
								/>
							);
						})}

						{/* Nodes */}
						{nodes.map((node) => {
							const position = nodePositions.get(node.id);
							if (!position) return null;

							const Icon = node.icon;
							const isFocused = focusedId === node.id;
							const labelLines = wrapLabel(node.shortName ?? node.name);

							return (
								<g className="constellation-node" key={node.id} style={{ opacity: prefersReducedMotion() ? 1 : 0 }}>
									<circle
										className="pointer-events-none"
										cx={position.x}
										cy={position.y}
										fill="var(--bg-primary)"
										r={isFocused ? 23 : 20}
										stroke="var(--accent)"
										strokeWidth={isFocused ? 3 : 2}
										style={{
											transition: prefersReducedMotion() ? "none" : "r 0.2s, stroke-width 0.2s",
										}}
									/>
									<foreignObject height="20" width="20" x={position.x - 10} y={position.y - 10}>
										<Icon className="pointer-events-none h-5 w-5" style={{ color: "var(--accent)" }} />
									</foreignObject>
									<text
										className="pointer-events-none select-none"
										dominantBaseline="middle"
										fill="var(--text-primary)"
										fontSize="10"
										fontWeight="500"
										textAnchor="middle"
										x={position.x}
										y={position.y + 34}
									>
										{labelLines.map((line, lineIndex) => (
											<tspan dy={lineIndex === 0 ? 0 : 11} key={`${node.id}-${line}`} x={position.x}>
												{line}
											</tspan>
										))}
									</text>
									<foreignObject height="56" width="56" x={position.x - 28} y={position.y - 28}>
										<button
											aria-label={`${node.name} technology node`}
											className="h-full w-full cursor-pointer rounded-full bg-transparent"
											onBlur={() => setHoveredNode(null)}
											onClick={() => handleNodeClick(node)}
											onFocus={() => setHoveredNode(node)}
											onMouseEnter={() => setHoveredNode(node)}
											onMouseLeave={() => setHoveredNode(null)}
											style={{ border: "none", outline: "none" }}
											type="button"
										/>
									</foreignObject>
								</g>
							);
						})}
					</svg>

					{/* Hover tooltip */}
					{hoveredNode && hoveredPosition && (
						<div
							className="pointer-events-none absolute z-20 w-44 rounded-lg border border-(--border) bg-(--bg-primary) p-3 shadow-lg"
							style={{
								left: `${tooltipLeft}px`,
								top: `${tooltipTop}px`,
							}}
						>
							<div className="font-semibold text-sm">{hoveredNode.name}</div>
							<div className="text-(--text-secondary) text-xs">Proficiency: {hoveredNode.proficiency}%</div>
							{hoveredNode.relatedProjects.length > 0 && (
								<div className="mt-1.5 text-(--text-secondary) text-xs">Related: {hoveredNode.relatedProjects.join(", ")}</div>
							)}
						</div>
					)}

					{/* Selected node details */}
					{selectedNode && (
						<div className="absolute right-4 bottom-4 left-4 rounded-lg border border-(--border) bg-(--bg-primary) p-4 shadow-lg">
							<div className="mb-2 flex items-center justify-between">
								<h4 className="font-semibold text-base">{selectedNode.name}</h4>
								<button
									aria-label="Close details"
									className="text-(--text-secondary) hover:text-(--accent)"
									onClick={() => setSelectedNode(null)}
									type="button"
								>
									×
								</button>
							</div>
							<div className="text-(--text-secondary) text-sm">
								<p>Category: {selectedNode.category}</p>
								<p>Proficiency: {selectedNode.proficiency}%</p>
								{selectedNode.relatedProjects.length > 0 && (
									<p className="mt-1">Related: {selectedNode.relatedProjects.join(", ")}</p>
								)}
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
