const ripple = document.querySelector('.cursor-ripple');

document.addEventListener('mousemove', (e) => {

  ripple.style.left = `${e.clientX}px`;
  ripple.style.top = `${e.clientY}px`;

});