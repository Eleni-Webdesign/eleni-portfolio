document.addEventListener("DOMContentLoaded", () => {

  const grid = document.querySelector('.grid');

  // CREATE GRID
  for (let row = 9; row >= 0; row--) {
    const base = row * 10;
    let nums = Array.from({ length: 10 }, (_, i) => base + i + 1);
    const rowsFromBottom = 9 - row;
    if (rowsFromBottom % 2 === 1) nums.reverse();

    for (const n of nums) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.dataset.number = n;
      cell.innerHTML = `<span class="num">${n}</span>`;
      grid.appendChild(cell);
    }
  }

  // 👉 PASTE YOUR FULL GAME CODE BELOW HERE (unchanged)

});



document.addEventListener("DOMContentLoaded", () => {
  const grid = document.querySelector(".grid");

  // GAME STATE
  let currentPlayer = 1;   // 1 or 2
  let positions = { 1: 1, 2: 1 };
  let characterSrc = { 1: null, 2: null };

  const diceFace = document.getElementById("diceFace");
  const rollDiceBtn = document.getElementById("rollDice");

  // Dropdown references
  const characterBtn1 = document.getElementById("characterBtn");
  const characterMenu1 = document.getElementById("characterMenu");
  const characterBtn2 = document.getElementById("characterBtn2");
  const characterMenu2 = document.getElementById("characterMenu2");

  // Board logic
  const SIZE = 10;
  const snakes = { 28: 10, 51: 32, 66: 15, 97: 78 };
  const ladders = { 4: 14, 9: 31, 17: 74, 21: 42 };

  // Render both players on the board
  function renderPlayers() {
    document.querySelectorAll(".cell img.character").forEach(c => c.remove());

    [1, 2].forEach(player => {
      if (!characterSrc[player]) return;
      const pos = positions[player];
      const cell = document.querySelector(`.cell[data-number="${pos}"]`);
      if (!cell) return;

      const img = document.createElement("img");
      img.src = characterSrc[player];
      img.classList.add("character");
      img.style.width = "40px";
      if (player === 2) img.style.transform = "translate(-50%, -20%)";

      cell.appendChild(img);
    });
  }

  // Animated movement
  function movePlayerAnimated(player, steps) {
    let stepCount = 0;
    const interval = setInterval(() => {
      if (positions[player] < 100 && stepCount < steps) {
if (positions[player] + 1 <= 100) { // Only increment if it doesn't exceed 100
positions[player] += 1;
}
renderPlayers();
stepCount++;
} else {
clearInterval(interval);

  // Check for snakes or ladders
  if (positions[player] < 100) {
    checkSnakeOrLadder(player);
  }

  // If player reached 100 exactly
  if (positions[player] === 100) {
    celebrateWinner(player);
    rollDiceBtn.disabled = true;
  }
}

}, 200);
}

  function checkSnakeOrLadder(player) {
    const pos = positions[player];
    if (ladders[pos]) positions[player] = ladders[pos];
    else if (snakes[pos]) positions[player] = snakes[pos];
    renderPlayers();

    if (positions[player] === 100) {
      celebrateWinner(player);
      rollDiceBtn.disabled = true;
      return;
    }

    switchTurn();
  }

  function switchTurn() {
    currentPlayer = currentPlayer === 1 ? 2 : 1;
    rollDiceBtn.textContent = `Roll Dice (Player ${currentPlayer})`;
  }

  function rollDice() {
    const roll = Math.floor(Math.random() * 6) + 1;
    diceFace.textContent = ["⚀","⚁","⚂","⚃","⚄","⚅"][roll - 1];
    movePlayerAnimated(currentPlayer, roll);
  }

  

  function celebrateWinner(player) {
    const playerImg = document.querySelector(`.cell img.character[src="${characterSrc[player]}"]`);
    if (!playerImg) return;

    playerImg.style.width = "80px";

    const banner = document.createElement("div");
    banner.textContent = `PLAYER ${player} WINS! 🎉`;
    banner.style.position = "absolute";
    banner.style.top = "50%";
    banner.style.left = "50%";
    banner.style.transform = "translate(-50%, -50%)";
    banner.style.background = "#ff0";
    banner.style.padding = "20px";
    banner.style.borderRadius = "10px";
    banner.style.fontSize = "2em";
    banner.style.zIndex = "1000";
    document.body.appendChild(banner);
  }

  // EVENT LISTENERS
  rollDiceBtn.addEventListener("click", () => {
    if (!characterSrc[1] || !characterSrc[2]) {
      alert("Both players must choose a character!");
      return;
    }
    rollDice();
  });

  // Dropdown toggles
  characterBtn1.addEventListener("click", () => characterMenu1.classList.toggle("show"));
  characterBtn2.addEventListener("click", () => characterMenu2.classList.toggle("show"));

  // Close dropdown when clicking outside
  window.addEventListener("click", e => {
    if (!e.target.closest(".dropdown")) {
      characterMenu1.classList.remove("show");
      characterMenu2.classList.remove("show");
    }
  });

  // Character selection
  characterMenu1.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      characterSrc[1] = btn.querySelector("img").src;
      characterMenu1.classList.remove("show");
      renderPlayers();
    });
  });

  characterMenu2.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      characterSrc[2] = btn.querySelector("img").src;
      characterMenu2.classList.remove("show");
      renderPlayers();
    });
  });

  rollDiceBtn.textContent = "Roll Dice (Player 1)";
});





document.addEventListener("click", () => {
    const music = document.getElementById("bgMusic");
    music.volume = 0.35; // adjust volume if needed
    music.play();
}, { once: true });



const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

bgMusic.volume = 0.35; // default volume

musicToggle.addEventListener("click", () => {
  if (bgMusic.paused) {
    bgMusic.play();
    musicToggle.textContent = "Pause Music";
  } else {
    bgMusic.pause();
    musicToggle.textContent = "Play Music";
  }
});


const volumeSlider = document.getElementById("musicVolume");

volumeSlider.addEventListener("input", () => {
  bgMusic.volume = volumeSlider.value;
});

