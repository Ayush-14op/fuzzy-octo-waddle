
//Event listener for greeting
document.addEventListener('DOMContentLoaded', () => {
  console.log("Portfolio Loaded Successfully!");

  
  const header = document.querySelector('header');
  header.addEventListener('click', () => {
    alert("Welcome to Ayush's Portfolio!");
  });
});

//Change background color on hover of section
const sections = document.querySelectorAll("section");

sections.forEach(sec => {
  sec.addEventListener("mouseenter", () => {
    sec.style.backgroundColor = "#7ba0f7ff";
  });
  sec.addEventListener("mouseleave", () => {
    sec.style.backgroundColor = "transparent";
  });
});
