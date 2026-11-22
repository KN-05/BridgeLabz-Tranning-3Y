/* jQuery.noConflict(true) was called in the HTML after each library loaded:
   $j1 = jQuery 1.12.4, $j2 = jQuery 3.7.1 -> both work together without clashing */

// ---------- Version 1 ($j1) ----------
$j1(document).ready(function () {
  // Scenario 1: carousel slider rotation
  var $slides = $j1("#carousel .slide"), i = 0;
  $slides.eq(0).show();
  setInterval(function () {
    $slides.eq(i).fadeOut(400, function () {
      i = (i + 1) % $slides.length;
      $slides.eq(i).fadeIn(400);
    });
  }, 3000);

  // Scenario 3: highlight active widget on click
  $j1(".widget").click(function () {
    $j1(".widget").removeClass("active");
    $j1(this).addClass("active");
  });
});

// ---------- Version 2 ($j2) ----------
$j2(function () {
  // Scenario 2: modal popup for notifications
  $j2("#openModal").on("click", function () { $j2("#modal").fadeIn(200); });
  $j2("#closeModal").on("click", function () { $j2("#modal").fadeOut(200); });

  // Scenario 4: tooltips on hover
  $j2(".tooltip-target").on("mouseenter", function () {
    var $t = $j2("<div class='tip'></div>").text($j2(this).data("tip"));
    var off = $j2(this).offset();
    $t.css({ top: off.top - 30, left: off.left }).appendTo("body");
  }).on("mouseleave", function () { $j2(".tip").remove(); });

  console.log("jQuery versions -> $j1:", $j1.fn.jquery, "| $j2:", $j2.fn.jquery);
});
