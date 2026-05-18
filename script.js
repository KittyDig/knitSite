document.addEventListener("DOMContentLoaded", function () {
  const rippleLayer = document.querySelector(".ripple-layer");

  if (!rippleLayer) {
    console.log("Ripple layer not found");
    return;
  }

  let lastRippleTime = 0;

  document.addEventListener("mousemove", function (event) {
    const now = Date.now();

    if (now - lastRippleTime < 120) return;

    lastRippleTime = now;

    const ripple = document.createElement("span");

    ripple.classList.add("water-ripple");

    ripple.style.left = event.clientX + "px";
    ripple.style.top = event.clientY + "px";

    rippleLayer.appendChild(ripple);

    setTimeout(function () {
      ripple.remove();
    }, 2200);
  });
});