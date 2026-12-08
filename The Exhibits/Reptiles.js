
let reptiles = [
    ["Chameleon", "chameleon", "Chameleons move their eyes independently.", "Can chameleons move their eyes independently?", true],
    ["Ball Python", "python", "Ball pythons curl up when threatened.", "Are ball pythons venomous?", false],
    ["Leopard Gecko", "gecko", "Geckos store fat in their tails.", "Do geckos store fat in their tails?", true],
    ["Green Iguana", "iguana", "Iguanas are excellent swimmers.", "Can iguanas swim?", true]
];

let photos = new Set();

// Create each reptile section.
reptiles.forEach(([name, file], i) => {
    $("#exhibits").append(`
        <div class="reptile" id="r${i}">
            <img src="../images/${file}.jpg" alt="${name}">
            <div class="info">
                <h2>${name}</h2>
                <p><span class="status">Awake</span> | Happiness: <span class="happy">0</span>/100</p>
                ${["Feed","Pet","Discover","Photo","Sleep","Quiz"].map(a =>
                    `<button onclick="act(${i}, '${a}', this)">${a}</button>`).join("")}
                <p class="message">Come say hello!</p>
            </div>
        </div>
    `);
});

// Handle button interactions.
function act(i, action, button) {
    let card = $("#r" + i);
    let msg = card.find(".message");
    let status = card.find(".status");
    let happy = card.find(".happy");
    let [name, file, fact, question, correct] = reptiles[i];

    if (action === "Feed" || action === "Pet") {
        if (status.text() === "Sleeping") return msg.text("It's resting!");
        happy.text(Math.min(100, Number(happy.text()) + (action === "Feed" ? 20 : 10)));
        msg.text("It enjoyed that!");
    }

    if (action === "Discover") msg.text(fact);

    if (action === "Photo") {
        photos.add(i);
        card.find("img").fadeOut(100).fadeIn(200);
        $("#collection").text("Reptiles Photographed: " + photos.size + "/4");
        msg.text("Nice picture!");
    }

    if (action === "Sleep") {
        let sleep = status.text() === "Awake";
        card.find("img").attr("src", "../images/" + file + (sleep ? "-sleep.jpg" : ".jpg"));
        status.text(sleep ? "Sleeping" : "Awake");
        $(button).text(sleep ? "Wake" : "Sleep");
        msg.text(sleep ? "Goodnight!" : "Good morning!");
    }

    if (action === "Quiz") msg.text(question).append(
        `<button onclick="$(this).parent().text('${correct ? "Correct!" : "Incorrect!"}')">Yes</button>
         <button onclick="$(this).parent().text('${correct ? "Incorrect!" : "Correct!"}')">No</button>`);
}
