// =========================
// CURRENT SEX
// =========================
let currentSex = "male";

// =========================
// STATE
// =========================
const state = {
  hair: 0,
  arms: 0,
  legs: 0,
  shoes: 0,
  skin: 0,
  sex: 0
};

// =========================
// IMAGE DATABASE (UNCHANGED PATHS)
// =========================
const images = {
  male: {
    hair: [
      "image/male/hair/Short_Brown_Hair_.png",
      "image/male/hair/Short_Orange_Hair.png",
      "image/male/hair/Short_Yellow_Hair.png",
      "image/male/hair/Mid_Brown_Hair.png",
      "image/male/hair/Mid_Oranges_Hair.png",
      "image/male/hair/Mid_Yellow_Hair.png",
      "image/male/hair/Long_Brown_Hair_.png",
      "image/male/hair/Long_Orange_Hair.png",
      "image/male/hair/Long_Yellow_Hair.png"
    ],

    arms: [
      "image/male/arm/shortredarm.png",
      "image/male/arm/shortcreamarm.png",
      "image/male/arm/shortyellowarm.png",
      "image/male/arm/mediumredarm.png",
      "image/male/arm/mediumcreamarm.png",
      "image/male/arm/mediumyellowarm.png",
      "image/male/arm/longredarm.png",
      "image/male/arm/longcreamarm.png",
      "image/male/arm/longyellowarm.png"
    ],

    legs: [
      "image/male/pant/Short_Blue_Pant.png",
      "image/male/pant/Short_Brown_Pant.png",
      "image/male/pant/Short_Cream_Pant.png",
      "image/male/pant/Mid_Blue_Pant.png",
      "image/male/pant/Mid_Brown_Pant.png",
      "image/male/pant/Mid_Cream_Pant.png",
      "image/male/pant/Long_Blue_Pant.png",
      "image/male/pant/Long_Brown_Pant.png",
      "image/male/pant/Long_Cream_Pant.png"
    ],

    shoes: [
      "image/male/shoes/Short_Shoes.png",
      "image/male/shoes/Medium_Shoes.png",
      "image/male/shoes/Long_Shoes.png"
    ],

    skin: [
      "image/male/skin/light.png",
      "image/male/skin/tan.png",
      "image/male/skin/dark.png"
    ],

    weapon: "image/male/wepon/sword.png"
  },

  female: {
    hair: [
      "image/Female/hair/short blond hair.png",
      "image/Female/hair/Short Dbrown hair.png",
      "image/Female/hair/short Lbrown hair.png",
      "image/Female/hair/mid blonde hair.png",
      "image/Female/hair/mid brown hair.png",
      "image/Female/hair/mid b hair.png",
      "image/Female/hair/loong blonde hair.png",
      "image/Female/hair/long Dbrown hair.png",
      "image/Female/hair/long b hair.png"
    ],

    arms: [
      "image/Female/top/short cream t.png",
      "image/Female/top/short grey t.png",
      "image/Female/top/cream short t.png",
      "image/Female/top/mid cream top.png",
      "image/Female/top/Mid grey top.png",
      "image/Female/top/mid t.png",
      "image/Female/top/long t.png",
      "image/Female/top/long grey top.png",
      "image/Female/top/Long white top.png"
    ],

    legs: [
      "image/Female/Skirt/ShortBlueSkirt.png",
      "image/Female/Skirt/ShortPurpleSkirt.png",
      "image/Female/Skirt/ShortRedSkirt.png",
      "image/Female/Skirt/MediumBlueSkirt.png",
      "image/Female/Skirt/MediumPurpleSkirt.png",
      "image/Female/Skirt/MediumRedSkirt.png",
      "image/Female/Skirt/LongBlueSkirt.png",
      "image/Female/Skirt/BluePurpleSkirt.png",
      "image/Female/Skirt/LongRedSkirt.png"
    ],

    shoes: [
      "image/Female/shoes/short shoes.png",
      "image/Female/shoes/mid shoes.png",
      "image/Female/shoes/long shoes.png"
    ],

    skin: [
      "image/Female/skin/lightskin.png",
      "image/Female/skin/tanskin.png",
      "image/Female/skin/darkskin.png"
    ]
  }
};

// =========================
// MAIN FUNCTION
// =========================
window.changeOption = function (type, direction) {

  // SEX SWITCH
  if (type === "sex") {
    state.sex = (state.sex + direction + 2) % 2;
    currentSex = state.sex === 0 ? "male" : "female";

    const sexValue = document.getElementById("sex-value");
    if (sexValue) {
      sexValue.textContent = currentSex === "male" ? "Male" : "Female";
    }

    updateCharacter();
    return;
  }

  // NORMAL OPTIONS
  const max = images[currentSex][type].length;
  state[type] = (state[type] + direction + max) % max;

  updateCharacter();
};

// =========================
// UPDATE CHARACTER
// =========================
function updateCharacter() {
  // IMAGES
  document.getElementById("hair-img").src = images[currentSex].hair[state.hair];
  document.getElementById("arms-img").src = images[currentSex].arms[state.arms];
  document.getElementById("legs-img").src = images[currentSex].legs[state.legs];
  document.getElementById("shoes-img").src = images[currentSex].shoes[state.shoes];
  document.getElementById("skin-img").src = images[currentSex].skin[state.skin];

  // AUTO TEXT FROM FILE NAME
  function formatName(path) {
    return path
      .split("/")
      .pop()
      .replace(".png", "")
      .replace(/_/g, " ")
      .replace(/\b\w/g, l => l.toUpperCase());
  }

  document.getElementById("hair-value").textContent =
    formatName(images[currentSex].hair[state.hair]);

  document.getElementById("arms-value").textContent =
    formatName(images[currentSex].arms[state.arms]);

  document.getElementById("legs-value").textContent =
    formatName(images[currentSex].legs[state.legs]);

  document.getElementById("shoes-value").textContent =
    formatName(images[currentSex].shoes[state.shoes]);

  document.getElementById("skin-value").textContent =
    formatName(images[currentSex].skin[state.skin]);

  // WEAPON
  const weapon = document.getElementById("weapon-img");

  if (weapon) {
    if (currentSex === "male") {
      weapon.style.display = "block";
      weapon.src = images.male.weapon;
    } else {
      weapon.style.display = "none";
    }
  }
}

// =========================
// RUN ON LOAD
// =========================
window.onload = function () {
  updateCharacter();
};

// =========================
// PROJECT SLIDER
// =========================
window.addEventListener("load", function () {

  const projects = document.querySelectorAll(".project");
  let current = 0;

  if (!projects || projects.length < 2) return;

  function switchProject() {
    projects.forEach(p => p.classList.remove("active"));
    current = (current + 1) % projects.length;
    projects[current].classList.add("active");
  }

  setInterval(switchProject, 4000);
});