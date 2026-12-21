<script lang="ts">
	import { onMount } from 'svelte';

	let canvas = $state<HTMLCanvasElement>();

	const month = new Date().getMonth();
	const isWinter = month === 11 || month <= 1;

	const COUNT = 120;
	const LEVELS = 8;
	const SPRITE = 64;

	onMount(() => {
		if (!canvas) return;

		const ctx = canvas.getContext('2d')!;

		let w = innerWidth,
			h = innerHeight,
			last = performance.now(),
			raf = 0;

		const sprites = Array.from({ length: LEVELS }, (_, i) => {
			const c = document.createElement('canvas');
			c.width = c.height = SPRITE;
			const g = c.getContext('2d')!,
				r = SPRITE / 2;
			const grad = g.createRadialGradient(r, r, 0, r, r, r);
			grad.addColorStop(0, '#fff');
			grad.addColorStop(0.75 - (0.75 * i) / (LEVELS - 1), 'rgba(255,255,255,.85)');
			grad.addColorStop(1, 'rgba(255,255,255,0)');
			g.fillStyle = grad;
			g.fillRect(0, 0, SPRITE, SPRITE);
			return c;
		});

		const make = () => {
			const z = Math.random(),
				k = 0.8 + Math.random() * 0.4;
			return {
				x: Math.random() * w,
				y: -Math.random() * h,
				z,
				size: (16 - z * 12) * 1.5 * k,
				speed: (200 - z * 140) * k,
				phase: Math.random() * 6.28,
				sway: 30 * (1 - z * 0.5),
				level: Math.round(Math.min(1, Math.abs(z - 0.5) * 2) * (LEVELS - 1)),
				alpha: 0.9 - z * 0.45
			};
		};

		const flakes = Array.from({ length: COUNT }, make).sort((a, b) => b.z - a.z);

		const resize = () => {
			if (!canvas) return;

			const dpr = devicePixelRatio || 1;
			w = innerWidth;
			h = innerHeight;
			canvas.width = w * dpr;
			canvas.height = h * dpr;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		};

		const frame = (now: number) => {
			const dt = Math.min(0.05, (now - last) / 1000);
			last = now;
			ctx.clearRect(0, 0, w, h);
			for (const f of flakes) {
				f.y += f.speed * dt;
				if (f.y > h + f.size) {
					f.y = -f.size;
					f.x = Math.random() * w;
				}
				ctx.globalAlpha = f.alpha * Math.max(0, Math.min(1, (h - f.y) / (h * 0.25)));
				const x = f.x + Math.sin(now / 800 + f.phase) * f.sway;
				ctx.drawImage(sprites[f.level], x - f.size / 2, f.y - f.size / 2, f.size, f.size);
			}
			raf = requestAnimationFrame(frame);
		};

		resize();

		addEventListener('resize', resize);

		raf = requestAnimationFrame(frame);

		return () => {
			cancelAnimationFrame(raf);
			removeEventListener('resize', resize);
		};
	});
</script>

{#if isWinter}
	<canvas bind:this={canvas}></canvas>
{/if}

<style>
	canvas {
		position: absolute;
		pointer-events: none;
		height: 100vh;
		width: 100vw;
		transition: opacity 0.4s ease;
	}
</style>
