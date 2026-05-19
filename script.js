$(document).ready(function () {
  $(".sew-background").ripples({
    resolution: 512,
    dropRadius: 25,
    perturbance: 0.08,
    interactive: false
  });

  $(document).on("mousemove", function (event) {
    $(".sew-background").ripples(
      "drop",
      event.clientX,
      event.clientY,
      25,
      0.04
    );
  });
});