
let following = false;

// Move the macaw when clicked.
$("#Macaw").click(function () {
    $(this).css({
        left: Math.random() * ($(".MacawTalk").width() - $(this).width()) + "px",
        bottom: Math.random() * Math.max(0, 200 - $(this).height()) + "px"
    });

    $("#MacawWords").text("You can't catch me!").fadeIn().delay(800).fadeOut();
});

<<<<<<< HEAD
// Show the macaw's dialogue.
$("#Macaw").hover(
    function () { $("#MacawWords").stop(true, true).fadeIn(); },
    function () { $("#MacawWords").stop(true, true).fadeOut(); }
=======


$("#creature").click(function () {
  $(this).toggleClass("transformed");
  $("#status").text("The creature changed shape.");
});

$("#creature").hover(
  function () {
    $("#thought").stop(true, true).slideDown(300);
    $("#status").text("The creature revealed a thought.");
  },
  function () {
    $("#thought").stop(true, true).slideUp(300);
    $("#status").text("The thought disappeared.");
  }
>>>>>>> 3c607549233e22f8c87bc3f908397a509c2fd763
);

// Change the creature's appearance.
$("#creature").click(function () {
    $(this).toggleClass("transformed");
    $("#status").text("The creature changed shape.");
});

// Reveal the creature's thoughts.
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

// Toggle following with the spacebar.
$(document).keydown(function (event) {
    if (event.code === "Space" && !event.repeat) {
        event.preventDefault();
        following = !following;

        $("#creature").toggleClass("following", following);
        $("#status").text(following ?
            "The creature is following you!" :
            "The creature stopped following you.");
    }
});

// Follow the cursor inside the enclosure.
$("#scene").mousemove(function (event) {
    if (following) {
        let x = event.pageX - $(this).offset().left;
        let y = event.pageY - $(this).offset().top;

        $("#creature").css({
            left: Math.max(0, Math.min(x + 20, $(this).width() - 120)),
            top: Math.max(0, Math.min(y + 20, $(this).height() - 120))
        });
    }
});
