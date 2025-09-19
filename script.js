window.addEventListener("load", function () {
	const samurai = document.querySelector(".samurai");
	const keyElements = document.querySelectorAll(".key");
	let keys = {};
	let currentAction = "idle";

	const updateSamurai = (action, direction = 1) => {
		if (currentAction === action) return;
		currentAction = action;
		samurai.className = `samurai ${action}`;
		samurai.style.transform = `translate(-50%, -50%) scaleX(${direction * 4}) scaleY(4)`;
	};

	const updateKeyVisual = (key, active) => {
		const keyEl = document.querySelector(`[data-key="${key}"]`);
		if (keyEl) keyEl.classList.toggle("active", active);
	};

	window.addEventListener("keydown", function (ev) {
		if (keys[ev.key]) return;
		keys[ev.key] = true;
		updateKeyVisual(ev.key, true);

		switch (ev.key) {
			case "d":
				updateSamurai("run", 1);
				break;
			case "a":
				updateSamurai("run", -1);
				break;
			case "k":
				updateSamurai("attack");
				break;
		}
	});

	window.addEventListener("keyup", function (ev) {
		keys[ev.key] = false;
		updateKeyVisual(ev.key, false);
		if (!keys["a"] && !keys["d"] && !keys["k"]) {
			updateSamurai("idle");
		}
	});
});
