
// Show and hide the ant's dialogue.
$("#AntDy").hover(
    function () {
        $("#note").show();
    },
    function () {
        $("#note").hide();
    }
);

$("#item-a").hover(
    function () {
        $("#noteA").show();
    },
    function () {
        $("#noteA").hide();
    }
);

$("#item-b").hover(
    function () {
        $("#noteB").show();
    },
    function () {
        $("#noteB").hide();
    }
);
//above is from the interactrions page provided to us "hover for more infromation"

// Each object stores an item's information.
let AntDy = {
    name: "Ant-thony",
    species:"Argentine ant",
    description: "An Argentine Ant, he's not from here, his colony attempted to invade the area. They were somewhat successful but for now they are mostly a nuisance. These ants can be found literally EVERYWHERE (almost)",
    image: "../images/AntThony.jpeg"
};

let itemA = {
    name: "Maque",
    species:"Masquito",
    description: "An evil little gal who sucks your blood and spreads disease... and I guess she pollinates as well, an annoying but sadly necessary bug for the environment.",
    image: "../images/detail-evilbug.jpg"
};

let itemB = {
    name: "Justin",
    species:"Monarch Butterfly",
    description: "A beautiful insect that lives a very short life outside of migratory season and an even still relatively short life in it. Justin migrates with a larger gathering of butterflies of the same species to central Mexico to escape the cold winters up north.",
    image: "../images/detail-butterfly.jpeg"
};

// Displays the selected item's information.
function showItem(item) {
    $("#detail-name").text(item.name);
    $("#detail-species").text(item.species);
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
// this second half above is the "click for detailed information" interasction from the library given to us. with light modifications.