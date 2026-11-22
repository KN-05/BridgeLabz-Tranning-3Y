$(document).ready(function () {
  // Scenario 1: click manager -> highlight direct reports (matched via data attributes)
  $(".manager").click(function () {
    $(".person").removeClass("hl sib");
    var id = $(this).data("id");
    $('.employee[data-manager="' + id + '"]').addClass("hl");
  });

  // Scenario 2: hover employee -> show contact info using .next()
  $(".person").hover(
    function () { $(this).next(".contact").slideDown(120); },
    function () { $(this).next(".contact").slideUp(120); }
  );

  // Scenario 3: click department -> colour every member using .children()
  $(".dept-title").click(function () {
    var dept = $(this).closest(".dept");
    dept.children(".members").children(".person").css("background-color", "#cdeac0");
  });

  // Scenario 4: random employee -> highlight siblings
  $("#randomBtn").click(function () {
    $(".person").removeClass("hl sib").css("background-color", "");
    var $emps = $(".employee");
    var $pick = $emps.eq(Math.floor(Math.random() * $emps.length));
    $pick.addClass("hl");
    $pick.siblings(".employee").addClass("sib");
  });

  // Scenario 5: collapse/expand team using .parent() and .find()
  $(".toggle-team").click(function () {
    var $section = $(this).parent().parent();      // header -> section
    $section.find(".members").slideToggle(200);
    $(this).text($(this).text() === "Collapse" ? "Expand" : "Collapse");
  });
});
