const canvas = document.getElementById("water-canvas");
const ctx = canvas.getContext("2d");

const image = new Image();
image.src = "assets/bg-ImagepOOL2.png";

let width;
let height;
let ripples = [];

function resizeCanvas() {
  width = window.innerWidth;
  height = window.innerHeight;

  canvas.width = width;
  canvas.height = height;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

image.onload = function () {
  animate();
};

function drawBackground() {
  ctx.drawImage(image, 0, 0, width, height);
}

function addRipple(x, y) {
  ripples.push({
    x: x,
    y: y,
    radius: 0,
    strength: 18,
    opacity: 0.45
  });
}

document.addEventListener("mousemove", function (event) {
  addRipple(event.clientX, event.clientY);
});

function animate() {
  ctx.clearRect(0, 0, width, height);

  drawBackground();

  ripples.forEach(function (ripple, index) {
    ripple.radius += 2.5;
    ripple.opacity *= 0.96;

    ctx.beginPath();

    ctx.arc(
      ripple.x,
      ripple.y,
      ripple.radius,
      0,
      Math.PI * 2
    );

    ctx.strokeStyle = `rgba(255, 255, 255, ${ripple.opacity})`;
    ctx.lineWidth = 2;

    ctx.shadowBlur = 12;
    ctx.shadowColor = `rgba(255, 255, 255, ${ripple.opacity})`;

    ctx.stroke();

    ctx.shadowBlur = 0;

    if (ripple.opacity < 0.02) {
      ripples.splice(index, 1);
    }
  });

  requestAnimationFrame(animate);
}