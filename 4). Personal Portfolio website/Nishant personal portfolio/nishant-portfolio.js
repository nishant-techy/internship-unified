// make the web developer section visibke through scrolling (2nd page)
const words = document.querySelectorAll("#web-developer-section .word");

window.addEventListener("scroll", () => {
  const sectionn = document.getElementById("web-developer-section");
  const rect = sectionn.getBoundingClientRect();
  const windowHeight = window.innerHeight;

  // Progress of scroll inside this section (0 = top, 1 = fully scrolled)
  const progress = Math.min(
    Math.max((windowHeight - rect.top) / windowHeight, 0),
    1
  );

  // Reveal words one by one depending on scroll progress
  words.forEach((word, index) => {
    if (progress > index * 0.25) {
      word.classList.add("visible");
    } else {
      word.classList.remove("visible");
    }
  });
});

// Fourth page css for revealing the about section (the text about me)
const steps = document.querySelectorAll("#about .step");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active"); //add the active class to show when they cross 80% of the step container of text about me
      } else {
        entry.target.classList.remove("active"); //remove the active class to show when they cross 80% of the step
      }
    });
  },
  { threshold: 0.8 } // visible when 80% of the step (container which contains the text about me) is visible
);
steps.forEach((step) => observer.observe(step));

// fifth page js (for project section) - (left to right, the main js of whole code)
const section = document.querySelector(".projects-section");
const heading = document.querySelector(
  ".the_top_heading_for_every_section_which_will_look_amazing"
);

window.addEventListener(
  "wheel",
  (e) => {
    if (window.innerWidth <= 768) return; // disable horizontal scroll on small screens

    const sectionTop = section.offsetTop;
    const sectionBottom = sectionTop + section.offsetHeight;
    const inSection =
      window.scrollY >= sectionTop && window.scrollY < sectionBottom;

    if (inSection) {
      if (heading) heading.style.position = "static";
      e.preventDefault();
      section.scrollLeft += e.deltaY;

      const atStart = section.scrollLeft === 0;
      const atEnd =
        section.scrollLeft + section.clientWidth >= section.scrollWidth;

      if ((atStart && e.deltaY < 0) || (atEnd && e.deltaY > 0)) {
        window.scrollBy(0, e.deltaY);
      }
    } else {
      if (heading) heading.style.position = "";
    }
  },
  { passive: false }
);

// applying the advanced lazy-loading technique that helps to reduce the pressure of website
// const projects = document.querySelectorAll("video, img");
// const observerr = new IntersectionObserver((entries) => {
//   entries.forEach((entry) => {
//     if (entry.isIntersecting) {
//       const el = entry.target;
//       const src = el.getAttribute("data-src");
//       if (src) {
//         el.src = src;
//         el.removeAttribute("data-src");
//       }
//     }
//   });
// });

// projects.forEach((el) => {
//   observerr.observe(el);
// });

// advanced lazy loading (works even if HTML uses plain src)
const lazyElements = document.querySelectorAll("img, video");

lazyElements.forEach((el) => {
  // making src to data-src
  if (!el.getAttribute("data-src") && el.getAttribute("src")) {
    el.setAttribute("data-src", el.getAttribute("src"));
    el.removeAttribute("src");

    // placeholder: tiny transparent pixel (so layout doesn't break)
    el.setAttribute(
      "src",
      "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=="
    );
  }
});

const lazyObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const src = el.getAttribute("data-src");
      if (src) {
        el.src = src;
        el.removeAttribute("data-src");
      }
      lazyObserver.unobserve(el); // stop observing once loaded
    }
  });
});

lazyElements.forEach((el) => lazyObserver.observe(el));

// Open & close popup for contact me
const openBtn = document.getElementById("openContactForm");
const closeBtn = document.getElementById("closeContactForm");
const popup = document.getElementById("contactFormPopup");

openBtn.addEventListener("click", () => {
  popup.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  popup.style.display = "none";
});

// it will make it disappear if user click somewhere else
window.addEventListener("click", (e) => {
  if (e.target === popup) {
    popup.style.display = "none";
  }
});

// Simple form validation
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault(); // stop actual submission

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  //so user have to fill everything before submission
  if (!name || !email || !subject || !message) {
    alert("Please fill out all required fields.");
    return;
  }

  // Success
  alert("Thank you! Your message has been sent.");
  e.target.reset(); // clear the form
  document.getElementById("contactFormPopup").style.display = "none"; // close popup
});

// add bar at the top of navbar by each section automatically
document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".custom-navbar li a");

  function activateLink() {
    let scrollY = window.scrollY + 100; // offset for navbar height

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", activateLink);
});
