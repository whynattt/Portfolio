document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".navbar .nav-link");
  const navbarCollapse = document.getElementById("mainNav");
  const bsCollapse =
    navbarCollapse && window.bootstrap
      ? new bootstrap.Collapse(navbarCollapse, { toggle: false })
      : null;

  // Smooth scrolling with offset for fixed navbar.
  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const targetId = link.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        const navHeight = document.querySelector(".custom-navbar").offsetHeight;
        const sectionTop =
          targetSection.getBoundingClientRect().top + window.scrollY - navHeight;

        window.scrollTo({
          top: sectionTop,
          behavior: "smooth",
        });
      }

      if (window.innerWidth < 992 && bsCollapse) {
        bsCollapse.hide();
      }
    });
  });

  // Typing effect.
  const typingTarget = document.getElementById("typingText");
  const typingPhrases = [
    "IT Student",
    "Aspiring Junior Developer",
    "Future Full-Stack Engineer",
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    if (!typingTarget) {
      return;
    }

    const currentPhrase = typingPhrases[phraseIndex];
    typingTarget.textContent = currentPhrase.substring(0, charIndex);

    if (!isDeleting && charIndex < currentPhrase.length) {
      charIndex += 1;
      setTimeout(typeLoop, 110);
    } else if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      setTimeout(typeLoop, 1200);
    } else if (isDeleting && charIndex > 0) {
      charIndex -= 1;
      setTimeout(typeLoop, 65);
    } else {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % typingPhrases.length;
      setTimeout(typeLoop, 350);
    }
  }

  typeLoop();

  // Fade in sections on scroll.
  const animatedSections = document.querySelectorAll(".fade-in-section");
  const progressBars = document.querySelectorAll(".progress-bar");
  let skillsAnimated = false;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.15 }
  );

  animatedSections.forEach((section) => observer.observe(section));

  // Animate progress bars once skills section appears.
  const skillsSection = document.getElementById("skills");
  const skillsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !skillsAnimated) {
          progressBars.forEach((bar) => {
            const widthValue = bar.getAttribute("data-width");
            bar.style.width = `${widthValue}%`;
          });
          skillsAnimated = true;
          skillsObserver.disconnect();
        }
      });
    },
    { threshold: 0.25 }
  );

  if (skillsSection) {
    skillsObserver.observe(skillsSection);
  }

  // Scroll-to-top button.
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  window.addEventListener("scroll", () => {
    if (!scrollTopBtn) {
      return;
    }
    if (window.scrollY > 350) {
      scrollTopBtn.style.display = "inline-flex";
    } else {
      scrollTopBtn.style.display = "none";
    }
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Dark/light theme toggle with localStorage.
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = document.documentElement.getAttribute("data-theme");
      const newTheme = currentTheme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", newTheme);
      localStorage.setItem("portfolio-theme", newTheme);
    });
  }
});
