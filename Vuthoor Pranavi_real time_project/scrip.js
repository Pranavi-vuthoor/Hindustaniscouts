// Simple welcome alert on page load
window.addEventListener('load', () => {
  console.log("Welcome to Hindustan Scouts & Guides Tribal Welfare Association!");
});

// script.js
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("nav a");

  links.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      const targetSection = document.getElementById(targetId);
      targetSection.scrollIntoView({ behavior: "smooth" });
    });
  });
});


// script.js
document.querySelectorAll('.member').forEach(member => {
  member.addEventListener('mouseenter', () => {
    member.style.transform = 'scale(1.05)';
  });
  member.addEventListener('mouseleave', () => {
    member.style.transform = 'scale(1)';
  });
});
