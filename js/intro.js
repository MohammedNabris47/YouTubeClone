const menuBtn = document.querySelectorAll(".bar");
const themeDark = document.querySelector(".moon i");
const box = document.querySelector(".box");

if (localStorage.getItem("darkMode") === "enable") {
  document.body.classList.add("dark-mode");
  themeDark.classList.replace("fa-moon", "fa-sun");
} else {
  themeDark.classList.replace("fa-sun", "fa-moon");
}

themeDark.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-mode");
  localStorage.setItem("darkMode", isDark ? "enable" : "disable");
  themeDark.classList.toggle("fa-sun", isDark);
  themeDark.classList.toggle("fa-moon", !isDark);
});

menuBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    document.body.classList.toggle("sidebar-hidden");
    box.classList.toggle("blur");
  });
});

box.addEventListener("click", () => {
  box.classList.remove("blur");
  document.body.classList.toggle("sidebar-hidden");
});
if (window.innerWidth >= 768) {
  document.body.classList.remove("sidebar-hidden");
}
