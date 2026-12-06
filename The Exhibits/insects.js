
// Show and hide the ant's dialogue.
$("#AntDy").hover(
    function () {
        $("#note").show();
    },
    function () {
        $("#note").hide();
    }
);

// Each object stores an item's information.
let AntDy = {
    name: "Ant-thony",
    description: "An Argentine ant. He's not originally from here. His people invaded the area and are now considered an invasive species.",
    image: "../images/AntReacts.png"
};

let itemA = {
    name: "Striped circle",
    description: "A light circle with three dark stripes.",
    image: "striped-circle.svg"
};

let itemB = {
    name: "Dotted square",
    description: "A dark square with four light dots.",
    image: "dotted-square.svg"
};

// Displays the selected item's information.
function showItem(item) {
    $("#detail-name").text(item.name);
    $("#detail-description").text(item.description);
    $("#detail-image").attr("src", item.image);
    $("#detail-image").attr("alt", item.name);
    $("#details").css("display", "flex");
}

// Click an item to inspect it.
$("#AntDy").click(function () {
    showItem(AntDy);
});

$("#item-a").click(function () {
    showItem(itemA);
});

$("#item-b").click(function () {
    showItem(itemB);
});
