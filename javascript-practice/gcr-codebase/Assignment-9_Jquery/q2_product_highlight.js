$(document).ready(function () {
  // Scenario 1: click on a product -> highlight background
  $(".product").click(function () {
    $(".product").removeClass("highlight");
    $(this).addClass("highlight");

    // Scenario 5: data attribute check for stock
    if ($(this).data("stock") === 0) {
      alert($(this).find("h3").text().replace("♡", "").trim() + " is OUT OF STOCK!");
    }
  });

  // Scenario 2: hover shows extra details
  $(".product").hover(
    function () { $(this).find(".details").stop(true, true).slideDown(150); },
    function () { $(this).find(".details").stop(true, true).slideUp(150); }
  );

  // Scenario 3: favorite icon toggles "selected" class
  $(".fav").click(function (e) {
    e.stopPropagation(); // don't trigger product click
    $(this).toggleClass("selected").text($(this).hasClass("selected") ? "♥" : "♡");
  });

  // Scenario 4: attribute selector -> style discounted products
  $(".product[data-discount]").css("background-color", "#ffeaea");
});
