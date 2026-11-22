$(document).ready(function () {
  var $banners = $(".banner");
  var rotating = false, timer = null, current = 0;

  // Scenario 1 & 2: hide / show specific banners (first 2 banners)
  $("#hideBtn").click(function () { $banners.slice(0, 2).hide(); });
  $("#showBtn").click(function () { $banners.show(); });

  // Scenario 3: slide up / down
  $("#slideUpBtn").click(function () { $banners.slice(2, 4).slideUp(); });
  $("#slideDownBtn").click(function () { $banners.slideDown(); });

  // Scenario 4: fade out / in gradually
  $("#fadeOutBtn").click(function () { $banners.eq(4).fadeOut(1000); });
  $("#fadeInBtn").click(function () { $banners.fadeIn(1000); });

  // Scenario 5: auto-rotate every 5 seconds using fadeIn / fadeOut
  function startRotation() {
    $banners.hide().eq(current).show();
    timer = setInterval(function () {
      $banners.eq(current).fadeOut(500, function () {
        current = (current + 1) % $banners.length;
        $banners.eq(current).fadeIn(500);
      });
    }, 5000);
    rotating = true;
  }
  function stopRotation() {
    clearInterval(timer);
    $banners.show();
    rotating = false;
  }
  $("#rotateBtn").click(function () { rotating ? stopRotation() : startRotation(); });

  startRotation(); // begin automatically on load
});
