console.log(
  "%c Kavin!!",
  "font-weight: bold; font-size: 50px;color: #264653; text-shadow: 3px 3px 0 #e76f51, 6px 6px 0 #f4f1de;padding:20px;"
);
console.log(
  "%cHey Curious, If you like my work feel free to contact me @Kavin",
  "color:#e76f51; font-family:monospace; font-size: 15px"
);

// copyright year
let currentYear = new Date();
document.getElementById("year").innerHTML = currentYear.getFullYear();

// theme
const bodyTheme = document.body;
const switchButton = document.getElementById("switch");

const prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)");

let storedTheme = localStorage.getItem("theme");

if (storedTheme) {
  if (storedTheme === "light") {
    bodyTheme.classList.add("light-theme");
  } else {
    bodyTheme.classList.add("dark-theme");
  }
} else {
  if (prefersDarkScheme.matches) {
    bodyTheme.classList.add("dark-theme");
  } else {
    bodyTheme.classList.add("light-theme");
  }
}

// Theme toggle
switchButton.addEventListener("click", () => {
  if (bodyTheme.classList.contains("dark-theme")) {
    bodyTheme.classList.replace("dark-theme", "light-theme");
    localStorage.setItem("theme", "light");
  } else {
    bodyTheme.classList.replace("light-theme", "dark-theme");
    localStorage.setItem("theme", "dark");
  }
});

// scroll to top
document.getElementById("scrollBtn1").addEventListener("click", function () {
  document.getElementById("containerForScroll").scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
});
document.getElementById("scrollBtn2").addEventListener("click", function () {
  document.getElementById("containerForScroll").scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
});
document.getElementById("scrollBtn3").addEventListener("click", function () {
  document.getElementById("containerForScroll").scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
});
