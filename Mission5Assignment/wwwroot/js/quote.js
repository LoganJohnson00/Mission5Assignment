// Runs after the page loads
$(document).ready(function () {

    const ratePerHour = 75.00; // <-- hourly rate

    // Set the rate box (non-editable)
    $("#rate").val(`$${ratePerHour.toFixed(2)}`);

    $("#calcBtn").on("click", function () {
        // Hide error each click
        $("#hoursError").hide();

        // Read hours input
        const hoursText = $("#hours").val();
        const hours = parseFloat(hoursText);

        // Validate: must be a number and > 0
        if (isNaN(hours) || hours <= 0) {
            $("#total").val("");          // clear output
            $("#hoursError").show();      // show error
            $("#hours").focus();
            return;
        }

        // Calculate total
        const total = hours * ratePerHour;

        // Output formatted total
        $("#total").val(`$${total.toFixed(2)}`);
    });

});