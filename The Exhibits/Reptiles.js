const reptiles = [
  ["Chameleon", "chameleon.jpg", "chameleon-sleep.jpg", "Chameleons can move their eyes independently.", "Can chameleons move their eyes independently?", true],
  ["Ball Python", "python.jpg", "python-sleep.jpg", "Ball pythons curl into a ball when threatened.", "Are ball pythons venomous?", false],
  ["Leopard Gecko", "gecko.jpg", "gecko-sleep.jpg", "Leopard geckos store fat in their tails.", "Do leopard geckos store fat in their tails?", true],
  ["Green Iguana", "iguana.jpg", "iguana-sleep.jpg", "Green iguanas are excellent swimmers.", "Are green iguanas unable to swim?", false]
];

const photos = new Set();
const box = document.getElementById("exhibits");

reptiles.forEach(([name, awake, sleep], i) => {
  box.insertAdjacentHTML("beforeend", `
    <div class="reptile" id="r${i}">
      <img src="../images/${awake}" alt="${name}">
      <h2>${name}</h2>
      <p class="status">🟢 Awake</p>
      <p>Happiness</p>
      <progress value="0" max="100"></progress>
      <div class="buttons">
        <button onclick="act(${i},'feed',this)">Feed</button>
        <button onclick="act(${i},'pet',this)">Pet</button>
        <button onclick="act(${i},'discover',this)">Discover</button>
        <button onclick="act(${i},'photo',this)">Photo</button>
        <button onclick="act(${i},'sleep',this)">Sleep</button>
        <button onclick="act(${i},'quiz',this)">Quiz</button>
      </div>
      <p class="message">Come say hello!</p>
    </div>
  `);
});

function act(i, type, btn) {
  const card = document.getElementById("r" + i);
  const img = card.querySelector("img");
  const bar = card.querySelector("progress");
  const msg = card.querySelector(".message");
  const status = card.querySelector(".status");
  const sleeping = card.dataset.sleep === "yes";

  if ((type === "feed" || type === "pet") && sleeping) {
    msg.textContent = "Shhh... I'm sleeping!";
    return;
  }

  if (type === "feed") {
    bar.value = Math.min(bar.value + 20, 100);
    msg.textContent = bar.value === 100 ? "I'm super happy!" : "Yummy!";
  }

  if (type === "pet") {
    bar.value = Math.min(bar.value + 10, 100);
    msg.textContent = "That feels nice!";
  }

  if (type === "discover") {
    msg.textContent = reptiles[i][3];
  }

  if (type === "photo") {
    photos.add(i);
    img.animate([{opacity:.3},{opacity:1}], {duration:300});
    msg.textContent = "📸 Photo captured!";
    document.getElementById("collection").textContent =
      `📸 Reptiles Photographed: ${photos.size}/4`;
    if (photos.size === 4) {
      document.getElementById("collection").textContent = "🏆 Wildlife Photographer! 4/4";
    }
  }

  if (type === "sleep") {
    if (sleeping) {
      card.dataset.sleep = "no";
      img.src = "../images/" + reptiles[i][1];
      status.textContent = "🟢 Awake";
      btn.textContent = "Sleep";
      msg.textContent = "Good morning!";
    } else {
      card.dataset.sleep = "yes";
      img.src = "../images/" + reptiles[i][2];
      status.textContent = "💤 Sleeping";
      btn.textContent = "Wake";
      msg.textContent = "Goodnight!";
    }
  }

  if (type === "quiz") {
    msg.innerHTML = `${reptiles[i][4]}<br>
      <button onclick="answer(${i},true)">Yes</button>
      <button onclick="answer(${i},false)">No</button>`;
  }
}

function answer(i, guess) {
  document.querySelector("#r" + i + " .message").textContent =
    guess === reptiles[i][5] ? "Correct! 🎉" : "Not quite! " + reptiles[i][3];
}