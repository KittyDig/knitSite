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
    if (now - lastMoveTime < 180) return;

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