$(document).ready(function () {

  // Scenario 5: insert a success message dynamically into the DOM
  function showMessage(text) {
    $("<div class='card'></div>").text("✔ " + text).hide()
      .appendTo("#msgBox").fadeIn(200).delay(1800).fadeOut(300, function () { $(this).remove(); });
  }

  // Attach handlers to one topic using .on() (reusable for newly-added topics)
  function bindTopic($li) {
    var name = $li.find(".name").text();
    // Scenario 1: Subscribe -> enable notifications
    $li.find(".sub-btn").on("click", function () {
      $li.addClass("on").find(".status").text("Notifications ON");
      showMessage("Subscribed to " + name);
    });
    // Scenario 2: Unsubscribe -> disable notifications
    $li.find(".unsub-btn").on("click", function () {
      $li.removeClass("on").find(".status").text("Unsubscribed");
      showMessage("Unsubscribed from " + name);
    });
    // Scenario 4: Remove -> detach events with .off() then delete the item
    $li.find(".remove-btn").on("click", function () {
      $li.find("button").off("click");
      $li.remove();
      showMessage("Removed topic " + name);
    });
  }

  // Bind existing topics
  $(".topic").each(function () { bindTopic($(this)); });

  // Scenario 3: dynamically add a new topic and attach .on() events
  $("#addTopic").on("click", function () {
    var t = $.trim($("#newTopic").val());
    if (!t) { alert("Enter a topic name"); return; }
    var $li = $("<li class='card topic'><span class='name'></span> <span class='status'>Unsubscribed</span><br>" +
      "<button class='sub-btn'>Subscribe</button><button class='unsub-btn'>Unsubscribe</button><button class='remove-btn'>Remove</button></li>");
    $li.find(".name").text(t);
    $("#topicList").append($li);
    bindTopic($li);
    $("#newTopic").val("");
    showMessage("Added topic " + t);
  });
});
