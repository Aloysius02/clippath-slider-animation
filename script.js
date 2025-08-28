// =========================
// Slider Data
// =========================
const sliderData = [
  { title: "Abstract Painting", img: "images/img1.jpg" },
  { title: "Modern Sculpture", img: "images/img2.jpg" },
  { title: "Street Art Mural", img: "images/img3.jpg" },
  { title: "Classic Portrait", img: "images/img4.jpg" },
  { title: "Landscape Drawing", img: "images/img5.jpg" },
  { title: "Digital Illustration", img: "images/img6.jpg" },
  { title: "Minimalist Design", img: "images/img7.jpg" },
  { title: "Photography Collection", img: "images/img8.jpg" },
  { title: "Graffiti Expression", img: "images/img9.jpg" },
  { title: "3D Render Artwork", img: "images/img10.jpg" },
  { title: "Impressionist Canvas", img: "images/img11.jpg" },
  { title: "Futuristic Concept Art", img: "images/img12.jpg" },
  { title: "Cubism Revival", img: "images/img13.jpg" },
  { title: "Surreal Fantasy Scene", img: "images/img14.jpg" },
  { title: "Pop Art Poster", img: "images/img15.jpg" },
];

// =========================
// Global State
// =========================
const mobileQuery = window.matchMedia("(max-width:800px)");
let isMobile;

function setIsMobile() {
  isMobile = mobileQuery.matches;
}
setIsMobile();

const splitHeroTitle = SplitText.create(".people-section h1", {
  type: "chars",
});

// =========================
// Initial State Setup
// =========================
function setInitialState() {
  // People section
  gsap.set(".people-image-container", { scale: 0 });
  gsap.set(".will-hide", {
    clipPath:
      "polygon(50% 0, 50% 0, 50% 0, 50% 0, 30% 50%, 50% 100%, 50% 100%, 50% 100%, 50% 100%, 30% 50%)",
  });
  gsap.set(".people-image-container svg", { opacity: 0 });
  gsap.set(splitHeroTitle.chars, { y: 20, opacity: 0 });

  // Slider section
  gsap.set(".slider-container", { scale: 0 });
}

// =========================
// Slider Initialization
// =========================
function initializeSlider() {
  const sliderImages = document.querySelector(".slider-images");
  const sliderText = document.querySelector(".slider-texts");

  sliderData.forEach(({ img, title }) => {
    // Create slide
    const slide = document.createElement("div");
    slide.className = "slide";

    const imgBox = document.createElement("div");
    const imageEl = document.createElement("img");
    imageEl.src = img;
    imgBox.appendChild(imageEl);
    slide.appendChild(imgBox);
    sliderImages.appendChild(slide);

    // Create title
    const titleEl = document.createElement("p");
    titleEl.textContent = title;
    sliderText.appendChild(titleEl);
  });

  // Add SVG lines
  const svg = document.querySelector(".slider-section svg");
  svg.innerHTML = getLinesMarkup();
}

function getLinesMarkup() {
  return isMobile
    ? `<line x1="50" y1="0" x2="20" y2="50" />
       <line x1="20" y1="50" x2="50" y2="100" />`
    : `<line x1="60" y1="0" x2="40" y2="50" />
       <line x1="40" y1="50" x2="60" y2="100" />`;
}

// =========================
// Loader Animation
// =========================
function loaderAnimation() {
  const loader = document.querySelector(".loader");
  const loaderText = loader.querySelector("p");

  gsap
    .timeline()
    .to(loaderText, {
      innerText: 100,
      duration: 5,
      snap: { innerText: 1 },
      onUpdate() {
        loaderText.textContent = `${Math.round(this.progress() * 100)}%`;
      },
    })
    .to(loader, {
      opacity: 0,
      duration: 0.5,
      ease: "power1.out",
      delay: 2,
      onComplete: () => {
        loader.style.display = "none";
        peopleAnimation();
      },
    });
}

// =========================
// People Section Animation
// =========================
function peopleAnimation() {
  const people = document.querySelectorAll(
    ".people-image-container .will-hide"
  );
  const middle = splitHeroTitle.chars.length / 2;

  const firstPart = splitHeroTitle.chars.slice(0, middle);
  const secondPart = splitHeroTitle.chars.slice(middle);

  // Title animation
  gsap.to(splitHeroTitle.chars, {
    y: 0,
    opacity: 1,
    duration: 1,
    stagger: 0.05,
    ease: "power3.out",
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".people-wrapper",
      start: "top top",
      end: `+=300%`,
      scrub: 1,
      pin: true,
    },
  });

  // Move text parts
  tl.to(firstPart, {
    duration: 1,
    onUpdate() {
      gsap.set(firstPart, { x: -window.innerWidth * this.progress() });
    },
  })
    .to(
      secondPart,
      {
        duration: 1,
        onUpdate() {
          gsap.set(secondPart, {
            x: window.innerWidth * this.progress(),
          });
        },
      },
      "<"
    )
    .to(
      ".people-image-container",
      {
        duration: 1,
        onUpdate() {
          gsap.set(".people-image-container", {
            scale: this.progress(),
          });
        },
      },
      "<"
    )
    .fromTo(".banner img", { scale: 2 }, { scale: 1 }, "<")
    .to(".people-image-container svg", { opacity: 1 })
    .fromTo(
      ".people-image-container div:nth-child(1) p",
      { x: 50, opacity: 0 },
      { x: 0, opacity: 1 }
    );

  // Animate each person
  people.forEach((item) => {
    const name = item.querySelector("p");
    const image = item.querySelector("img");

    tl.to(
      item,
      {
        clipPath:
          "polygon(50% 0, 100% 0, 100% 0, 100% 0, 30% 50%, 50% 100%, 50% 100%, 50% 100%, 50% 100%, 30% 50%)",
      },
      "<+=1"
    )
      .to(item, {
        clipPath:
          "polygon(50% 0, 100% 0, 100% 100%, 100% 100%, 30% 50%, 50% 100%, 50% 100%, 50% 100%, 50% 100%, 30% 50%)",
      })
      .to(item, {
        clipPath:
          "polygon(50% 0, 100% 0, 100% 100%, 50% 100%, 30% 50%, 50% 100%, 50% 100%, 50% 100%, 50% 100%, 30% 50%)",
      })
      .to(item, {
        clipPath:
          "polygon(50% 0, 100% 0, 100% 100%, 50% 100%, 30% 50%, 50% 100%, 0% 100%, 0% 100%, 0% 100%, 30% 50%)",
      })
      .to(item, {
        clipPath:
          "polygon(50% 0, 100% 0, 100% 100%, 50% 100%, 30% 50%, 50% 100%, 0% 100%, 0% 0%, 0% 0%, 30% 50%)",
      })
      .to(item, {
        clipPath:
          "polygon(50% 0, 100% 0, 100% 100%, 50% 100%, 30% 50%, 50% 100%, 0% 100%, 0% 0%, 50% 0%, 30% 50%)",
      })
      .fromTo(image, { scale: 1.6 }, { scale: 1, duration: 2 }, "<-=2")
      .fromTo(name, { x: 50, opacity: 0 }, { x: 0, opacity: 1 });
  });
}

// =========================
// Helpers: Closest Element
// =========================
function getClosestImg() {
  return getClosestElement(".slide img");
}

function getClosestText() {
  const closest = getClosestElement(".slider-texts p", (text) => {
    gsap.set(text, { opacity: 0.5 });
  });
  return closest;
}

function getClosestElement(selector, callback) {
  const viewportCenter = window.innerHeight / 2;
  let closest = null;
  let closestDistance = Infinity;

  document.querySelectorAll(selector).forEach((el) => {
    const rect = el.getBoundingClientRect();
    const centerY = rect.top + rect.height / 2;
    const distance = Math.abs(centerY - viewportCenter);

    if (callback) callback(el);

    if (distance < closestDistance) {
      closestDistance = distance;
      closest = el;
    }
  });

  return closest;
}

// =========================
// Slider Animation
// =========================
function sliderAnimation() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".slider-section",
      start: "top top",
      end: `+=${window.innerHeight * 3}px`,
      scrub: 1,
      pin: true,
      pinSpacing: true,
    },
    onUpdate() {
      const bgImage = document.querySelector(".bg-image");

      const closestText = getClosestText();
      if (closestText) gsap.set(closestText, { opacity: 1 });

      const closestImg = getClosestImg();
      if (closestImg) bgImage.src = closestImg.src;
    },
  });

  // Title animation
  const splitSliderTitle = new SplitText(".slider-section h1", {
    type: "words",
  });
  
  tl.from(splitSliderTitle.words, {
    y: 20,
    opacity: 0,
    duration: 0.6,
    stagger: 0.04,
  })
    .to(splitSliderTitle.words.slice(0, 2), {
      duration: 1,
      onUpdate() {
        gsap.set(splitSliderTitle.words.slice(0, 2), {
          x: -window.innerWidth * this.progress(),
        });
      },
    })
    .to(
      splitSliderTitle.words.slice(2),
      {
        duration: 1,
        onUpdate() {
          gsap.set(splitSliderTitle.words.slice(2), {
            x: window.innerWidth * this.progress(),
          });
        },
      },
      "<"
    )
    .to(
      ".slider-container",
      {
        duration: 1,
        onUpdate() {
          gsap.set(".slider-container", { scale: this.progress() });
        },
      },
      "<"
    )
    .from(".bg-image", { scale: 2 }, "<")
    .from(".slider-section line", { opacity: 0 });

  // Slides animation
  const slides = document.querySelectorAll(".slide");
  const titles = document.querySelectorAll(".slider-texts p");
  const scaleEnd = tl.duration();

  slides.forEach((slide, i) => {
    const imgBox = slide.querySelector("div");
    const delay = i * 0.1;

    tl.to(slide, { rotate: 180, ease: "linear" }, scaleEnd + delay)
      .to(imgBox, { rotate: -180, ease: "linear" }, scaleEnd + delay)
      .to(titles[i], { y: "-120vh", ease: "linear" }, scaleEnd + delay);
  });
}

// =========================
// Init + Event Listeners
// =========================
function init() {
  setInitialState();
  loaderAnimation();
  initializeSlider();
  sliderAnimation();
}

mobileQuery.addEventListener("change", () => {
  setIsMobile();
  init();
});

document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(SplitText, ScrollTrigger);

  const lenis = new Lenis();
  lenis.on("scroll", ScrollTrigger.update);

  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  init();
});
