import type { Action } from 'svelte/action';

// Motion road: see the header of app.css. These two actions cover the only things
// CSS cannot do — a frame-by-frame number count and the pointer tilt on fine pointers.
// Both leave the server-rendered final state untouched and bail out for reduced motion.

export function formatBaht(value: number): string {
	return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export const countUp: Action<HTMLElement, { to: number; duration?: number }> = (node, params) => {
	if (typeof window === 'undefined') return;
	const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	node.textContent = formatBaht(params.to);
	if (reduce) return;

	let played = false;
	const io = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting || played) continue;
				played = true;
				io.disconnect();
				const duration = params.duration ?? 1100;
				const start = performance.now();
				const tick = (now: number) => {
					const t = Math.min(1, (now - start) / duration);
					const eased = 1 - Math.pow(1 - t, 3);
					node.textContent = formatBaht(params.to * eased);
					if (t < 1) requestAnimationFrame(tick);
					else node.textContent = formatBaht(params.to);
				};
				requestAnimationFrame(tick);
			}
		},
		{ threshold: 0.35 }
	);
	io.observe(node);

	return {
		destroy() {
			io.disconnect();
		}
	};
};

export const pointerTilt: Action<HTMLElement> = (node) => {
	if (typeof window === 'undefined') return;
	const fine = window.matchMedia('(pointer: fine)').matches;
	const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (!fine || reduce) return;

	const move = (event: PointerEvent) => {
		const rect = node.getBoundingClientRect();
		if (!rect.width || !rect.height) return;
		const x = (event.clientX - rect.left) / rect.width - 0.5;
		const y = (event.clientY - rect.top) / rect.height - 0.5;
		node.style.setProperty('--tilt-y', `${(x * 4).toFixed(2)}deg`);
		node.style.setProperty('--tilt-x', `${(-y * 3).toFixed(2)}deg`);
	};
	const leave = () => {
		node.style.setProperty('--tilt-y', '0deg');
		node.style.setProperty('--tilt-x', '0deg');
	};

	node.addEventListener('pointermove', move);
	node.addEventListener('pointerleave', leave);

	return {
		destroy() {
			node.removeEventListener('pointermove', move);
			node.removeEventListener('pointerleave', leave);
		}
	};
};
