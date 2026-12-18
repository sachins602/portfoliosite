"use client";

import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useScrollTrigger } from "~/hooks/use-anime";
import { easing, prefersReducedMotion, timing } from "~/lib/animations";
import anime, { type Timeline } from "~/lib/anime";
import { ConstellationBackground } from "../ui/constellation-background";
import { GhostText } from "../ui/ghost-text";
import { Section } from "../ui/section";
import { TextScramble } from "../ui/text-scramble";

const name = "Sachin Sapkota";
const subtitle = "Full Stack Developer | React, Next.js, TypeScript, Node.js & Go";
const tagline = "Building scalable web apps from Brampton, Ontario";

function getGreeting(): string {
	const hour = new Date().getHours();
	if (hour < 12) return "Good morning";
	if (hour < 18) return "Good afternoon";
	return "Good evening";
}

export function Hero() {
	const nameRef = useRef<HTMLDivElement>(null);
	const subtitleRef = useRef<HTMLDivElement>(null);
	const taglineRef = useRef<HTMLDivElement>(null);
	const buttonsRef = useRef<HTMLDivElement>(null);
	const greetingRef = useRef<HTMLDivElement>(null);
	const [subtitleText, setSubtitleText] = useState("");
	const [showCursor, setShowCursor] = useState(true);
	const [greeting, setGreeting] = useState("Hello");
	const hasAnimated = useRef(false);
	const timelineRef = useRef<Timeline | null>(null);
	const typingIntervalRef = useRef<NodeJS.Timeout | null>(null);

	useEffect(() => {
		setGreeting(getGreeting());
	}, []);

	// The animation callback using timeline
	const animationCallback = (_element: HTMLElement) => {
		if (prefersReducedMotion() || hasAnimated.current) return;
		hasAnimated.current = true;

		// Cleanup any existing timeline
		if (timelineRef.current) {
			timelineRef.current.pause();
			timelineRef.current = null;
		}

		// Helper function to start typing effect
		const startTyping = () => {
			if (!subtitleRef.current) return;
			let currentIndex = 0;
			const chars = subtitle.split("");

			const typeChar = () => {
				if (currentIndex < chars.length) {
					setSubtitleText(subtitle.slice(0, currentIndex + 1));
					currentIndex++;
					typingIntervalRef.current = setTimeout(typeChar, 50);
				} else {
					setShowCursor(false);
					// Animate tagline and buttons after typing completes
					if (taglineRef.current) {
						anime({
							targets: taglineRef.current,
							opacity: [0, 1],
							translateY: [20, 0],
							duration: timing.normal,
							easing: easing.easeOut,
						});
					}
					// Animate buttons
					if (buttonsRef.current) {
						anime({
							targets: buttonsRef.current.children,
							opacity: [0, 1],
							scale: [0.8, 1],
							delay: anime.stagger(100),
							duration: timing.normal,
							easing: easing.elasticOut,
						});
					}
				}
			};

			typeChar();
		};

		// Create master timeline for coordinated sequencing
		const tl = anime.timeline({
			autoplay: true,
		});

		// Animate greeting
		if (greetingRef.current) {
			anime({
				targets: greetingRef.current,
				opacity: [0, 1],
				translateY: [20, 0],
				duration: timing.normal,
				easing: easing.easeOut,
				complete: () => {
					// Animate name letters after greeting starts (with overlap)
					if (nameRef.current) {
						const letters = nameRef.current.children;
						anime({
							targets: letters,
							opacity: [0, 1],
							translateY: [30, 0],
							delay: anime.stagger(50),
							duration: timing.normal,
							easing: easing.elasticOut,
							complete: () => {
								// Start typing after name animation completes
								setTimeout(() => {
									startTyping();
								}, 600);
							},
						});
					}
				},
			});
		}

		timelineRef.current = tl;
	};

	const sectionRef = useScrollTrigger<HTMLElement>(animationCallback, {
		once: true,
		threshold: 0.1,
	});

	// Cleanup timeline and typing interval on unmount
	useEffect(() => {
		return () => {
			if (timelineRef.current) {
				timelineRef.current.pause();
				timelineRef.current = null;
			}
			if (typingIntervalRef.current) {
				clearTimeout(typingIntervalRef.current);
			}
		};
	}, []);

	const scrollToSection = (id: string) => {
		const element = document.getElementById(id);
		if (element) {
			element.scrollIntoView({ behavior: "smooth", block: "start" });
		}
	};

	return (
		<Section
			className="relative flex min-h-screen items-center justify-center overflow-hidden py-0"
			container={false}
			id="hero"
			ref={sectionRef}
		>
			<ConstellationBackground />
			<div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center">
					{/* Profile Image */}
					<div className="mb-8 flex justify-center">
						<div className="relative h-24 w-24 overflow-hidden rounded-full border-(--accent) border-2 shadow-xl md:h-32 md:w-32">
							<Image
								alt={name}
								fill
								priority
								sizes="(max-width: 768px) 96px, 128px"
								src={`https://github.com/sachins602.png`}
							/>
						</div>
					</div>

					{/* Greeting */}
					<div className="mb-4 text-(--text-secondary) text-lg sm:text-xl" ref={greetingRef}>
						<TextScramble delay={200} speed={50} text={`${greeting}!`} />
					</div>

					{/* Name */}
					<h1
						className="mb-6 whitespace-nowrap font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
						ref={nameRef}
					>
						{name.split("").map((char, index) => {
							const uniqueKey = `char-${index}-${char.charCodeAt(0)}`;
							return (
								<GhostText key={uniqueKey} offsetDistance={8} style={{ opacity: prefersReducedMotion() ? 1 : 0 }}>
									{char === " " ? "\u00A0" : char}
								</GhostText>
							);
						})}
					</h1>

					{/* Subtitle with typing effect */}
					<div
						className="mb-4 min-h-[2em] font-medium text-(--text-secondary) text-xl sm:text-2xl md:text-3xl"
						ref={subtitleRef}
					>
						{subtitleText}
						{showCursor && <span className="ml-1 inline-block h-[1em] w-0.5 animate-pulse bg-(--accent)" />}
					</div>

					{/* Tagline */}
					<p
						className="mb-12 text-(--text-secondary) text-lg sm:text-xl"
						ref={taglineRef}
						style={{ opacity: prefersReducedMotion() ? 1 : 0 }}
					>
						{tagline}
					</p>

					{/* CTA Buttons */}
					<div className="flex flex-col items-center justify-center gap-4 sm:flex-row" ref={buttonsRef}>
						<button
							className="transform rounded-lg bg-(--accent) px-8 py-4 font-semibold text-white transition-colors hover:scale-105 hover:bg-(--accent-hover) active:scale-95"
							onClick={() => scrollToSection("projects")}
							style={{ opacity: prefersReducedMotion() ? 1 : 0 }}
							type="button"
						>
							View Projects
						</button>
						<button
							className="transform rounded-lg border-(--accent) border-2 px-8 py-4 font-semibold text-(--accent) transition-colors hover:scale-105 hover:bg-(--accent)/10 active:scale-95"
							onClick={() => scrollToSection("contact")}
							style={{ opacity: prefersReducedMotion() ? 1 : 0 }}
							type="button"
						>
							Contact Me
						</button>
					</div>

					{/* Scroll indicator */}
					<div className="mt-16 animate-bounce">
						<ArrowDown className="mx-auto h-6 w-6 text-(--text-secondary)" />
					</div>
				</div>
			</div>
		</Section>
	);
}
