'use client';

import { useEffect, useRef } from 'react';

// Background-removed photo in /public, e.g. '/portrait.png'. null = default silhouette.
const PHOTO: string | null = '/portrait.png';
const GAP = 5;
const SWING = 15; // pixels: higher swings further
const BUILD = 1800; // milliseconds from the first row to the last
const SETTLE = 700; // milliseconds for each dot to fade and slide into place

export default function DotPortrait() {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		const ctx = canvas?.getContext('2d');
		if (!canvas || !ctx) return;

		const { width, height } = canvas.getBoundingClientRect();
		const scale = window.devicePixelRatio || 1;
		canvas.width = width * scale;
		canvas.height = height * scale;
		ctx.scale(scale, scale);

		const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const pointer = { x: -999, y: -999 };
		let dots: { x: number; y: number; color: string; delay: number; drift: number }[] = [];
		let startedAt = 0;
		let frame = 0;
		let cancelled = false;

		// Turn a drawing into dots: keep opaque pixels, darker pixels become bigger dots
		const sample = (draw: (c: CanvasRenderingContext2D) => void) => {
			const source = document.createElement('canvas');
			source.width = Math.round(width);
			source.height = Math.round(height);
			const c = source.getContext('2d', { willReadFrequently: true });
			if (!c) return;
			draw(c);
			const { data } = c.getImageData(0, 0, source.width, source.height);
			dots = [];
			for (let y = GAP; y < source.height; y += GAP) {
				for (let x = GAP; x < source.width; x += GAP) {
					const i = (y * source.width + x) * 4;
					if (data[i + 3] < 128) continue;
					dots.push({
						x,
						y,
						color: `rgb(${data[i]} ${data[i + 1]} ${data[i + 2]})`,
						delay: (1 - y / source.height) * BUILD + Math.random() * 250, // bottom rows first
						drift: (Math.random() - 0.5) * 50,
					});
				}
			}
		};

		const silhouette = (c: CanvasRenderingContext2D) => {
			const shade = c.createRadialGradient(width * 0.6, height * 0.3, 10, width * 0.5, height * 0.55, height * 0.6);
			shade.addColorStop(0, '#222');
			shade.addColorStop(1, '#bbb');
			c.fillStyle = shade;
			c.beginPath();
			c.ellipse(width / 2, height * 0.34, width * 0.23, height * 0.24, 0, 0, Math.PI * 2);
			c.ellipse(width / 2, height, width * 0.46, height * 0.38, 0, Math.PI, Math.PI * 2);
			c.fill();
		};

		const render = (time: number) => {
			ctx.clearRect(0, 0, width, height);
			startedAt ||= time;
			for (const dot of dots) {
				const progress = still ? 1 : Math.min(1, Math.max(0, (time - startedAt - dot.delay) / SETTLE));
				const eased = 1 - (1 - progress) ** 3;
				const left = 1 - eased; // how far the dot still has to travel
				// Pendulum: the head swings most, the shoulders stay planted, with a small ripple
				const sway = still
					? 0
					: Math.sin(time / 650) * SWING * (1 - dot.y / height) + Math.sin(time / 300 + dot.y / 25) * 2.5;
				const dx = dot.x - pointer.x;
				const dy = dot.y - pointer.y;
				const distance = Math.hypot(dx, dy) || 1;
				const push = Math.max(0, 1 - distance / 55) * 6;
				ctx.globalAlpha = eased;
				ctx.fillStyle = distance < 55 ? `hsl(${355 + (distance / 55) * 25} 55% 68%)` : dot.color;
				ctx.beginPath();
				ctx.arc(
					dot.x + sway * eased + dot.drift * left + (dx / distance) * push,
					dot.y + 40 * left + (dy / distance) * push,
					2.3,
					0,
					Math.PI * 2,
				);
				ctx.fill();
			}
			frame = requestAnimationFrame(render);
		};

		const move = (event: PointerEvent) => {
			const box = canvas.getBoundingClientRect();
			pointer.x = event.clientX - box.left;
			pointer.y = event.clientY - box.top;
		};
		const leave = () => {
			pointer.x = pointer.y = -999;
		};

		const start = () => {
			if (!cancelled) frame = requestAnimationFrame(render);
		};

		if (PHOTO) {
			const image = new window.Image();
			image.onload = () => {
				sample((c) => {
					// Leave room at the sides so the swing isn't cut off
					const fit = Math.min((width - SWING * 2) / image.width, height / image.height);
					const w = image.width * fit;
					const h = image.height * fit;
					c.drawImage(image, (width - w) / 2, height - h, w, h);
				});
				start();
			};
			image.src = PHOTO;
		} else {
			sample(silhouette);
			start();
		}

		canvas.addEventListener('pointermove', move);
		canvas.addEventListener('pointerleave', leave);
		return () => {
			cancelled = true;
			cancelAnimationFrame(frame);
			canvas.removeEventListener('pointermove', move);
			canvas.removeEventListener('pointerleave', leave);
		};
	}, []);

	return <canvas ref={canvasRef} role="img" aria-label="Dotted portrait of Norhani Ayaon" className="h-full w-full" />;
}