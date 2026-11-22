$(document).ready(function () {
  // Scenario 1: click question -> toggle its answer
  $(".question").click(function () {
    $(this).next(".answer").slideToggle(200);
  });

  // Scenario 2: hover -> change question colour
  $(".question").hover(
    function () { $(this).css("color", "#e63946"); },
    function () { $(this).css("color", ""); }
  );

  // Scenario 3: double-click -> collapse all answers
  $(".question").dblclick(function () {
    $(".answer").slideUp(200);
  });

  // Scenario 4: focus on input -> highlight parent question
  $(".answer input").focus(function () {
    var q = $(this).closest(".faq").find(".question");
    q.css("background-color", "#ffe08a");
  });

  // Scenario 5: blur -> reset background colour
  $(".answer input").blur(function () {
    $(this).closest(".faq").find(".question").css("background-color", "");
  });
});
