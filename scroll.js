var bar = document.createElement("div");
bar.id = "progress";
document.body.prepend(bar);

var heroImage = document.querySelector(".intro img");
var heroText = document.querySelector(".intro > div");
var marqueeText = document.getElementById("marqueeText");
var headings = document.querySelectorAll("h2, .sub, .filters");
var cards = document.querySelectorAll(".card");

for (var i = 0; i < headings.length; i++) {
  headings[i].classList.add("fly-left");
}
for (var j = 0; j < cards.length; j++) {
  cards[j].classList.add("fly");
}

if (marqueeText) {
  marqueeText.textContent = "ANIMATION ✦ ILLUSTRATION ✦ GRAPHIC DESIGN ✦ PHOTOGRAPHY ✦ VIDEO ✦ ".repeat(20);
}
function onScroll() {
  var scrolled = window.scrollY; 
  var pageHeight = document.documentElement.scrollHeight - window.innerHeight;

  bar.style.transform = "scaleX(" + scrolled / pageHeight + ")";

  if (heroImage) {
    heroImage.style.transform = "translateY(" + scrolled * 0.25 + "px) rotate(" + scrolled * 0.01 + "deg)";
  }

  if (heroText) {
    heroText.style.opacity = 1 - scrolled / 600;
  }

  if (marqueeText) {
    marqueeText.style.transform = "translateX(" + scrolled * -0.8 + "px)";
  }

  for (var a = 0; a < headings.length; a++) {
    if (headings[a].getBoundingClientRect().top < window.innerHeight - 80) {
      headings[a].classList.add("show");
    } else {
      headings[a].classList.remove("show");
    }
  }

  for (var b = 0; b < cards.length; b++) {
    if (cards[b].getBoundingClientRect().top < window.innerHeight - 80) {
      cards[b].classList.add("show");
    } else {
      cards[b].classList.remove("show");
    }
  }
}

window.addEventListener("scroll", onScroll);
onScroll();