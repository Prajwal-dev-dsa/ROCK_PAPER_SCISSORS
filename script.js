let boxes = document.querySelectorAll(".boxes");
let userscore = document.querySelector(".user-score-update");
let compscore = document.querySelector(".comp-score-update");
let h3 = document.querySelector("h3");

let arr = ["rock", "paper", "scissor"];

let userchoice = "",
  compchoice = "";
let val = false;
let usercount = 0,
  compcount = 0;

function scoreupdate(val) {
  if (val) {
    userscore.textContent = ++usercount;
    h3.textContent = `You Won! ${userchoice} beats ${compchoice}`;
    h3.style.backgroundColor = "rgb(0, 212, 0)";
  } else {
    compscore.textContent = ++compcount;
    h3.textContent = `You Lost! ${compchoice} beats ${userchoice}`;
    h3.style.backgroundColor = "red";
  }
}

function comparison(userchoice, compchoice) {
  if (userchoice === compchoice) {
    h3.textContent = `It's a Draw`;
    h3.style.backgroundColor = "royalblue";
  } else {
    if (userchoice === "rock") {
      val = compchoice === "paper" ? false : true;
    } else if (userchoice === "paper") {
      val = compchoice === "rock" ? true : false;
    } else {
      val = compchoice === "paper" ? true : false;
    }
    scoreupdate(val);
  }
}

function computer() {
  let random = Math.floor(Math.random() * 3);
  compchoice = arr[random];
  comparison(userchoice, compchoice);
}

boxes.forEach((elem, idx) => {
  elem.addEventListener("click", () => {
    userchoice = arr[idx];
    computer();
  });
  console.log(elem);
});
