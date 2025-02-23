document.addEventListener("DOMContentLoaded", () => {
  // Sticky navbar on scroll
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      navbar.classList.add("sticky");
    } else {
      navbar.classList.remove("sticky");
    }

    // Scroll-up button show/hide
    const scrollUpBtn = document.querySelector(".scroll-up-btn");
    if (window.scrollY > 500) {
      scrollUpBtn.classList.add("show");
    } else {
      scrollUpBtn.classList.remove("show");
    }
  });

  // Scroll-up button click
  const scrollUpBtn = document.querySelector(".scroll-up-btn");
  scrollUpBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "auto" }); // Scroll to top
  });

  // Smooth scroll on menu item click
  const menuLinks = document.querySelectorAll(".navbar .menu li a");
  menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
      document.documentElement.style.scrollBehavior = "smooth"; // Enable smooth scroll
    });
  });

  // Toggle menu/navbar
  // const menuBtn = document.querySelector(".menu-btn");
  // const menu = document.querySelector(".navbar .menu");
  // const menuBtnIcon = document.querySelector(".menu-btn i");
  // menuBtn.addEventListener("click", () => {
  //   menu.classList.toggle("active");
  //   menuBtnIcon.classList.toggle("active");
  // });

  // Toggle menu/navbar
  $(document).ready(function () {
    let menu = $('.menu');
    let menuBtn = $('.menu-btn i');
    
    $('.menu-btn').click(function () {
        menu.toggleClass("active");
        menuBtn.toggleClass("fa-times"); // Changes menu icon
    });

    // Close menu on clicking a link
    $('.menu li a').click(function () {
        menu.removeClass("active");
        menuBtn.removeClass("fa-times");
    });
});


  // Typing text animation
  const typed = new Typed(".typing", {
    strings: ["Front-End Developer", "Developer"],
    typeSpeed: 100,
    backSpeed: 90,
    loop: true,
  });

  const typed2 = new Typed(".typing-2", {
    strings: ["Front-End Developer", "Developer"],
    typeSpeed: 100,
    backSpeed: 90,
    loop: true,
  });

  // Owl Carousel
  const carousel = document.querySelector(".carousel");
  if (carousel) {
    $(carousel).owlCarousel({
      margin: 20,
      loop: true,
      autoplay: true,
      autoplayTimeOut: 2000,
      autoplayHoverPause: true,
      responsive: {
        0: {
          items: 1,
          nav: false,
        },
        600: {
          items: 2,
          nav: false,
        },
        1000: {
          items: 3,
          nav: false,
        },
      },
    });
  }
});
