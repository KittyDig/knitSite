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

const cards = document.querySelectorAll(".card");

const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalText = document.getElementById("modal-text");
const modalGallery = document.getElementById("modal-gallery");
const modalClose = document.querySelector(".modal-close");

if (modal && modalTitle && modalText && modalGallery && modalClose) {
  cards.forEach(function (card) {
    card.addEventListener("click", function () {
      modalTitle.textContent = card.dataset.title;
      modalText.textContent = card.dataset.text;

      modalGallery.innerHTML = "";

      const images = card.dataset.gallery.split(",");

      images.forEach(function (imagePath) {
        const img = document.createElement("img");
        img.src = imagePath.trim();
        img.alt = card.dataset.title;

        modalGallery.appendChild(img);
      });

      modal.classList.add("open");
    });
  });

  modalClose.addEventListener("click", function () {
    modal.classList.remove("open");
  });

  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      modal.classList.remove("open");
    }
  });
}
document.addEventListener("DOMContentLoaded", function () {
  const container = document.querySelector(".floating-categories");
  const fishElements = document.querySelectorAll(".floating-categories a");

  if (!container || fishElements.length === 0) return;

  const mouse = {
    x: -9999,
    y: -9999
  };

  const fish = [];

  fishElements.forEach(function (element) {
    const maxX = container.clientWidth - element.offsetWidth;
    const maxY = container.clientHeight - element.offsetHeight;

    fish.push({
      element: element,
      x: Math.random() * maxX,
      y: Math.random() * maxY,
      speedX: (Math.random() - 0.5) * 0.8,
      speedY: (Math.random() - 0.5) * 0.8
    });
  });

  document.addEventListener("mousemove", function (event) {
    const containerRect = container.getBoundingClientRect();

    mouse.x = event.clientX - containerRect.left;
    mouse.y = event.clientY - containerRect.top;
  });

  function animateFish() {
    const containerWidth = container.clientWidth;
    const containerHeight = container.clientHeight;

    fish.forEach(function (item) {
      const fishWidth = item.element.offsetWidth;
      const fishHeight = item.element.offsetHeight;

      const centerX = item.x + fishWidth / 2;
      const centerY = item.y + fishHeight / 2;

      const dx = centerX - mouse.x;
      const dy = centerY - mouse.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const avoidDistance = 220;

      if (distance < avoidDistance && distance > 0) {
        const force = (avoidDistance - distance) / avoidDistance;

        item.speedX += (dx / distance) * force * 0.08;
        item.speedY += (dy / distance) * force * 0.08;
      }

      item.x += item.speedX;
      item.y += item.speedY;

            // gentle drag
      item.speedX *= 0.998;
      item.speedY *= 0.998;

      // maintain minimum movement
      const minSpeed = 0.15;

      if (Math.abs(item.speedX) < minSpeed) {
        item.speedX += (Math.random() - 0.5) * 0.08;
      }

      if (Math.abs(item.speedY) < minSpeed) {
        item.speedY += (Math.random() - 0.5) * 0.08;
      }

      if (item.x <= 0 || item.x + fishWidth >= containerWidth) {
        item.speedX *= -1;
      }

      if (item.y <= 0 || item.y + fishHeight >= containerHeight) {
        item.speedY *= -1;
      }

      item.x = Math.max(0, Math.min(item.x, containerWidth - fishWidth));
      item.y = Math.max(0, Math.min(item.y, containerHeight - fishHeight));
    });

    // fish kinda bounce off each other
    for (let i = 0; i < fish.length; i++) {
      for (let j = i + 1; j < fish.length; j++) {
        const a = fish[i];
        const b = fish[j];

        const aWidth = a.element.offsetWidth;
        const aHeight = a.element.offsetHeight;
        const bWidth = b.element.offsetWidth;
        const bHeight = b.element.offsetHeight;

        const aCenterX = a.x + aWidth / 2;
        const aCenterY = a.y + aHeight / 2;
        const bCenterX = b.x + bWidth / 2;
        const bCenterY = b.y + bHeight / 2;

        const dx = bCenterX - aCenterX;
        const dy = bCenterY - aCenterY;

        const distance = Math.sqrt(dx * dx + dy * dy);

        const minDistance = (aWidth + bWidth) / 2.6;

        if (distance < minDistance && distance > 0) {
          const overlap = minDistance - distance;

          const pushX = (dx / distance) * overlap * 0.004;
          const pushY = (dy / distance) * overlap * 0.004;

          a.speedX -= pushX;
          a.speedY -= pushY;

          b.speedX += pushX;
          b.speedY += pushY;
        }
      }
    }

    fish.forEach(function (item) {
      item.element.style.left = item.x + "px";
      item.element.style.top = item.y + "px";
    });

    requestAnimationFrame(animateFish);
  }

  animateFish();
});