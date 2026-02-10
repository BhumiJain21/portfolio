// Typing Effect
const text = ["Data Analyst", "Python Developer", "Power BI Expert", "Data Science Student"];
let i = 0, j = 0;

function type() {
  if (j < text[i].length) {
    document.getElementById("typing").innerHTML += text[i][j];
    j++;
    setTimeout(type, 100);
  } else {
    setTimeout(erase, 1500);
  }
}

function erase() {
  if (j > 0) {
    document.getElementById("typing").innerHTML = text[i].substring(0, j - 1);
    j--;
    setTimeout(erase, 50);
  } else {
    i = (i + 1) % text.length;
    setTimeout(type, 500);
  }
}

type();

// Dark Mode Toggle
document.getElementById("darkToggle").onclick = () => {
  document.body.classList.toggle("light");
};
