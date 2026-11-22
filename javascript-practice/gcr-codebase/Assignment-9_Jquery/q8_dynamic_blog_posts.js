$(document).ready(function () {
  var count = 5;

  // Scenario 1: append a new post at the end
  $("#addPost").click(function () {
    count++;
    $("#posts").append("<article class='card post'><h3>New Post #" + count + "</h3><p>This post was added dynamically.</p></article>");
  });

  // Scenario 2: prepend a featured post at the top
  $("#prependPost").click(function () {
    count++;
    $("#posts").prepend("<article class='card post featured'><h3>⭐ Featured Post #" + count + "</h3><p>Top story of the day.</p></article>");
  });

  // Scenario 3: remove the last post
  $("#removePost").click(function () {
    $("#posts .post:last").remove();
  });

  // Scenario 4: add tags using .before() (above title) and .after() (below text)
  $("#addTag").click(function () {
    $(".post").each(function () {
      if ($(this).find(".tag").length === 0) {
        $(this).find("h3").before("<span class='tag before'>New</span>");
        $(this).find("p").after("<span class='tag'>#blog</span><span class='tag'>#jquery</span>");
      }
    });
  });

  // Scenario 5: highlight posts containing a keyword
  $("#hlBtn").click(function () {
    var kw = $.trim($("#keyword").val()).toLowerCase();
    $(".post").removeClass("match");
    if (!kw) return;
    $(".post").each(function () {
      if ($(this).text().toLowerCase().indexOf(kw) > -1) $(this).addClass("match");
    });
  });
});
