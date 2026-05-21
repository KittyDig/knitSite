$(document).ready(function () {

  $(".sew-background").ripples({
    resolution: 512,
    dropRadius: 18,
    perturbance: 0.03,
    interactive: false
  });

  let lastMoveTime = 0;

  $(document).on("mousemove", function (event) {

    const now = Date.now();

    // gentle delay between ripples
    if (now - lastMoveTime < 140) return;

    lastMoveTime = now;

    $(".sew-background").ripples(
      "drop",
      event.clientX,
      event.clientY,
      14,      // ripple size
      0.018    // ripple strength
    );

  });

});

document.addEventListener("DOMContentLoaded", function () {
  const container = document.querySelector(".floating-categories");
  const words = document.querySelectorAll(".floating-categories a");

  if (!container || words.length === 0) return;

  const mouse = {
    x: -9999,
    y: -9999
  };

  const floatingWords = [];

  words.forEach(function (word, index) {
    floatingWords.push({
      element: word,
      x: 80 + index * 180,
      y: 80 + index * 70,
      speedX: (Math.random() - 0.5) * 0.8,
      speedY: (Math.random() - 0.5) * 0.8
    });
  });

  document.addEventListener("mousemove", function (event) {
    const containerRect = container.getBoundingClientRect();

    mouse.x = event.clientX - containerRect.left;
    mouse.y = event.clientY - containerRect.top;
  });

  function animateWords() {
    const containerWidth = container.clientWidth;
    const containerHeight = container.clientHeight;

    floatingWords.forEach(function (item) {
      const word = item.element;

      const wordWidth = word.offsetWidth;
      const wordHeight = word.offsetHeight;

      const wordCenterX = item.x + wordWidth / 2;
      const wordCenterY = item.y + wordHeight / 2;

      const dx = wordCenterX - mouse.x;
      const dy = wordCenterY - mouse.y;

      const distance = Math.sqrt(dx * dx + dy * dy);
      const avoidDistance = 220;

      if (distance < avoidDistance && distance > 0) {
        const force = (avoidDistance - distance) / avoidDistance;

        item.speedX += (dx / distance) * force * 0.08;
        item.speedY += (dy / distance) * force * 0.08;
      }

      item.x += item.speedX;
      item.y += item.speedY;

      item.speedX *= 0.995;
      item.speedY *= 0.995;

      if (item.x <= 0 || item.x + wordWidth >= containerWidth) {
        item.speedX *= -1;
      }

      if (item.y <= 0 || item.y + wordHeight >= containerHeight) {
        item.speedY *= -1;
      }

      item.x = Math.max(0, Math.min(item.x, containerWidth - wordWidth));
      item.y = Math.max(0, Math.min(item.y, containerHeight - wordHeight));

      word.style.left = item.x + "px";
      word.style.top = item.y + "px";

      const angle = Math.atan2(item.speedY, item.speedX) * 180 / Math.PI;

word.style.transform =
  `translate(0,0) rotate(${angle * 0.15}deg)`;
    });

    requestAnimationFrame(animateWords);
  }

  animateWords();
});