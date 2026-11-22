$(document).ready(function () {
  // Simulated list of emails already in the database (uniqueness check)
  var existing = ["admin@test.com", "user@test.com", "khush@test.com"];
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Helper: mark field invalid (red border via .css()) or valid
  function setState($f, $err, ok, msg) {
    $f.css("border", ok ? "2px solid green" : "2px solid red");   // Scenario 5
    $err.text(ok ? "" : msg);
    return ok;
  }

  $("#regForm").submit(function (e) {
    e.preventDefault();
    $("#success").hide();

    // Scenario 1: name not empty
    var nameOk = setState($("#name"), $("#nameErr"), $.trim($("#name").val()) !== "", "Name is required");

    // Scenario 2: email format + uniqueness
    var email = $.trim($("#email").val()).toLowerCase(), emailOk = false, msg = "";
    if (!emailRegex.test(email)) msg = "Enter a valid email";
    else if ($.inArray(email, existing) > -1) msg = "Email already registered";
    else emailOk = true;
    emailOk = setState($("#email"), $("#emailErr"), emailOk, msg);

    // Scenario 3: password min 8 characters
    var passOk = setState($("#password"), $("#passErr"), $("#password").val().length >= 8, "Password must be at least 8 characters");

    // Scenario 4: success message when all valid
    if (nameOk && emailOk && passOk) {
      existing.push(email);
      $("#success").slideDown();
      this.reset();
      $("#regForm input").css("border", "");
    }
  });
});
