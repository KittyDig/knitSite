const rippleLayer = document.querySelector(".ripple-layer");

let lastRippleTime = 0;

document.addEventListener("mousemove", function (event) {
  const now = Date.now();

  // controls how often ripples appear
  if (now - lastRippleTime < 120) return;

  lastRippleTime = now;

  const ripple = document.createElement("span");

  ripple.classList.add("water-ripple");

  ripple.style.left = `${event.clientX}px`;
  ripple.style.top = `${event.clientY}px`;

  rippleLayer.appendChild(ripple);

  setTimeout(() => {
    ripple.remove();
  }, 1400);
});