
// Add individual animal headings.
$("#introduction").prepend('<h2 class="animal-title">The Deer</h2>');

$("#sec-animal").prepend('<h2 class="animal-title">The Gorilla</h2>');

$("#third-animal").eq(0).prepend('<h2 class="animal-title">The Giraffe</h2>');

$("#third-animal").eq(1).prepend('<h2 class="animal-title">The Black Panther</h2>');

// Enlarge animal images when clicked.
$(".profile img, #sec-animal img, #third-animal img").click(function () {
    $("body").append(`
        <div id="photo-view">
            <img src="${$(this).attr("src")}">
        </div>
    `);

    $("#photo-view").click(function () {
        $(this).remove(); 
    });
});

// Close the image using Escape.
$(document).keydown(function (event) {
    if (event.key === "Escape") {
        $("#photo-view").remove();
    }
});

// Fix navigation links.
$(".Map a").each(function () {
    $(this).attr("href", $(this).attr("href").replace("The Exhibits/", ""));
});

$(".Map ol").prepend('<li><a href="../index.html">← Zoo Entrance</a></li>');
