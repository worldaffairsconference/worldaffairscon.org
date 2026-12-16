// The backgrounds run independently of scroll, the speaker rail and its motion settings.
export function startBackgroundMotion(draw: (deltaSeconds: number) => void) {
	let frame = 0;
	let timer = 0;
	let lastFrame = 0;
	let lastDraw = 0;

	function paint(now: number) {
		const delta = (now - lastDraw) / 1000;
		lastDraw = now;
		draw(delta);
	}

	function animate() {
		frame = requestAnimationFrame(animate);
		lastFrame = performance.now();
		paint(lastFrame);
	}

	// Some browsers suspend animation frames on a visible page. Keep a single
	// frame request pending and use a timer only until those callbacks resume.
	function checkFrames() {
		const now = performance.now();
		const stalled = now - lastFrame > 250;
		timer = window.setTimeout(checkFrames, stalled ? 1000 / 30 : 250);
		if (stalled) paint(now);
	}

	function stop() {
		cancelAnimationFrame(frame);
		window.clearTimeout(timer);
	}

	function restart() {
		stop();
		if (document.hidden) return;
		lastFrame = lastDraw = performance.now();
		frame = requestAnimationFrame(animate);
		timer = window.setTimeout(checkFrames, 250);
		draw(0);
	}

	document.addEventListener("visibilitychange", restart);
	window.addEventListener("pageshow", restart);
	restart();
	return () => {
		stop();
		document.removeEventListener("visibilitychange", restart);
		window.removeEventListener("pageshow", restart);
	};
}
