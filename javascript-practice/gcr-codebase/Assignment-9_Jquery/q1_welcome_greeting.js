$(document).ready(function () {
  // Quotes array (5 items)
  var quotes = [
    "Believe you can and you're halfway there.",
    "Success is the sum of small efforts repeated daily.",
    "Dream big. Start small. Act now.",
    "The only way to do great work is to love what you do.",
    "Push yourself, because no one else will do it for you."
  ];

  // Decide greeting using current hour (page-load logic)
  var hour = new Date().getHours();
  var greeting = hour < 12 ? "Good Morning!" : hour < 17 ? "Good Afternoon!" : "Good Evening!";
  $("#greeting").text(greeting);

  // Scenario 2: change text to a random motivational quote
  $("#changeBtn").click(function () {
    var q = quotes[Math.floor(Math.random() * quotes.length)];
    $("#greeting").text(q);
  });

  // Scenario 3: toggle visibility of the welcome message
  $("#toggleBtn").click(function () {
    $("#welcomeMsg").toggle();
  });

  // Scenario 4: alert when greeting is clicked
  $("#greeting").click(function () {
    alert("You clicked: " + $(this).text());
  });
});
