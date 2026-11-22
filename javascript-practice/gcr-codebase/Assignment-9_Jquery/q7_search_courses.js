$(document).ready(function () {
  // store original text so highlighting can be reset
  $(".course").each(function () { $(this).data("orig", $(this).text()); });
  updateCount();

  function updateCount() {
    $("#count").text("Matched courses: " + $(".course:visible").length);
  }

  // Scenario 1: real-time filtering using .keyup()
  $("#search").keyup(function () {
    var term = $.trim($(this).val()).toLowerCase();
    $(".course").each(function () {
      var $c = $(this), text = $c.data("orig"), idx = text.toLowerCase().indexOf(term);
      if (term === "" ) {
        $c.text(text).show();                     // reset
      } else if (idx > -1) {
        // Scenario 2: highlight matched text using .css()
        var html = text.substring(0, idx) + "<span class='m'>" + text.substr(idx, term.length) + "</span>" + text.substring(idx + term.length);
        $c.html(html).show();                     // Scenario 3: show matching
        $c.find(".m").css({ "background-color": "yellow", "font-weight": "bold" });
      } else {
        $c.text(text).hide();                     // hide non-matching
      }
    });
    updateCount();                                // Scenario 4: dynamic count
  });

  // Scenario 5: clear search -> reset list
  $("#clearBtn").click(function () {
    $("#search").val("");
    $(".course").each(function () { $(this).text($(this).data("orig")).show(); });
    updateCount();
  });
});
