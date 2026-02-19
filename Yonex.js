//Explore Now Button
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href").substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop,
        behavior: "smooth",
      });
    }
  });
});

//Navigation Bar
document.addEventListener("DOMContentLoaded", () => {
  const homeLink = document.getElementById("home-link");
  if (homeLink) {
    homeLink.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  const productsLink = document.getElementById("products-link");
  if (productsLink) {
    productsLink.addEventListener("click", (e) => {
      e.preventDefault();
      windows.location.href = "All Products.html";
    });
  }
});

const aboutLink = document.getElementById("about-link");
if (aboutLink) {
  aboutLink.addEventListener("click", (e) => {
    e.preventDefault();
    const footerSection = document.getElementById("about");
    if (footerSection) {
      footerSection.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
}
