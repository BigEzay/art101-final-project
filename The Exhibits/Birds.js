
let following = false;

// Move the macaw when clicked.
$("#Macaw").click(function () {
    $(this).css({
        left: Math.random() * Math.max(0, $(".MacawTalk").width() - $(this).width()),
        bottom: Math.random() * Math.max(0, $(".MacawTalk").height() - $(this).height())
    });
    $("#MacawWords").stop(true, true).fadeIn().delay(800).fadeOut();
});

// Show and hide bird dialogue.
$("#Macaw, #Mordy").hover(
    function () { $(this).next().stop(true, true).fadeIn(); },
    function () { $(this).next().stop(true, true).fadeOut(); }
);

// Change the little bird's appearance.
$("#creature").click(function () {
    $(this).toggleClass("transformed");
    $("#status").text("The creature changed shape.");
});

// Reveal the little bird's thoughts.
$("#creature").hover(
    function () {
        $("#thought").stop(true, true).slideDown(300);
        $("#status").text("The creature revealed a thought.");
    },
    function () {
        $("#thought").stop(true, true).slideUp(300);
        $("#status").text("The thought disappeared.");
    }
);

// Toggle cursor following.
$(document).keydown(function (event) {
    if (event.code === "Space" && !event.repeat) {
        event.preventDefault();
        following = !following;
        $("#creature").toggleClass("following", following);
        $("#status").text(following ? "Following your cursor!" : "Stopped following.");
    }
});

// Follow the cursor inside the enclosure.
$("#scene").mousemove(function (event) {
    if (following) {
        $("#creature").css({
            left: Math.max(0, Math.min(event.pageX - $(this).offset().left + 20, $(this).width() - 120)),
            top: Math.max(0, Math.min(event.pageY - $(this).offset().top + 20, $(this).height() - 120))
        });
    }
});
