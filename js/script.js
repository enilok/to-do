//BI



//UI
$(document).ready(function () {
    $("#submit").click(function () {
        let inputVal = $(".text").val().trim();

        if (inputVal !== "") {
            // Capitalize the first letter
            let task = inputVal.charAt(0).toUpperCase() + inputVal.slice(1);
            // Append the list item with two images
            $("#list").append(`
                <li>
                    ${task}
                    <img src="img/check.png" class="accept-btn" width="20px" height="20px" style="cursor:pointer; margin-left:10px;">
                    <img src="img/reject.png" class="reject-btn" width="20px" height="20px" style="cursor:pointer; margin-left:5px;">
                </li>
            `);

            // Clear the input
            $(".text").val("");
        }

    });

    // Handle reject button click (delete task)
    $("#list").on("click", ".reject-btn", function () {
        $(this).closest("li").remove();
    });

    // Handle accept button click (hide check image and mark task done)
    $("#list").on("click", ".accept-btn", function () {
        $(this).hide(); // Hide the accept button
        $(this).closest("li").css({
            "text-decoration": "line-through",
            "opacity": "0.6"
        });
    });
    $('#bgInput').on('change', function (event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (e) {
                $('#main').css('background-image', `url('${e.target.result}')`);
            };
            reader.readAsDataURL(file);
        }
    });
});
