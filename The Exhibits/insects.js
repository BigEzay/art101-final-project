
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
    Species:"Argentine ant",
    description: "An Arginitne Ant, hes not from here, his people attempted to invaded the area. They were somewhat sucesfull but for now they are mostly a nucence.(spell check later)",

    image: "../images/AntThony.jpeg"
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
