'use strict';

///////////////////////////////////////
// Modal window

const header = document.querySelector('.header');
const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.btn--close-modal');
const btnsOpenModal = document.querySelectorAll('.btn--show-modal');
const section1 = document.querySelector('#section--1');
const btnScrollTo = document.querySelector('.btn--scroll-to');
const nav = document.querySelector('.nav');
const allSections = document.querySelectorAll('.section');
const dotContainer = document.querySelector('.dots');

const openModal = function (e) {
  e.preventDefault();
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

btnsOpenModal.forEach(btn => btn.addEventListener('click', openModal));
btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});

// Smooth Scrolling

btnScrollTo.addEventListener('click', function (e) {
  const s1coords = section1.getBoundingClientRect();
  // section--1 coordinates with position relative to that of viewport
  // console.log(s1coords);

  // btn--scroll-to coordinates
  // console.log(e.target.getBoundingClientRect());

  // where have we scrolled through the website

  // console.log('Current scroll (X/Y)', window.pageXOffset, pageYOffset);

  // pageXOffset: How many pixels scrolled horizontally (usually 0 on most sites)

  // pageYOffset: How many pixels scrolled down vertically
  // current height and width of website which is being displayed

  // console.log(
  //   'height/width viewport',
  //   document.documentElement.clientHeight,
  //   document.documentElement.clientWidth,
  // );

  // Scrolling
  // window.scrollTo(
  //   s1coords.x + window.pageXOffset,
  //   s1coords.y + window.pageYOffset,
  // );
  // calculates the absolute position on the page by adding the current scroll offset to the element's viewport-relative position.

  // Smooth Scrolling
  // window.scrollTo({
  //   left: s1coords.x + window.pageXOffset,
  //   top: s1coords.y + window.pageYOffset,
  //   behavior: 'smooth',
  // });

  section1.scrollIntoView({ behavior: 'smooth' });
});

/////////////////////////////////////
// Page Navigation

// document.querySelectorAll('.nav__link').forEach(function (el) {
//   el.addEventListener('click', function (e) {
//     e.preventDefault();
//     const id = this.getAttribute('href');
//     document.querySelector(id).scrollIntoView({ behaviour: 'smooth' });
//   });
// });

// Event Delegation - not attaching the same event handler function to multiple elements link before in function(el)

// 1.  Add event listener to common parent element
// 2. Determine what element originated the event

document.querySelector('.nav__links').addEventListener('click', function (e) {
  e.preventDefault();
  if (e.target.classList.contains('nav__link')) {
    const id = e.target.getAttribute('href');
    document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
  }
});

////////////////////////////////////

// console.log(document.documentElement);
// console.log(document.head);
// console.log(document.body);

// NodeList
// const allSections = document.querySelectorAll('.section');
// console.log(allSections);

// HTML Collection -  changes when DOM changes
// const allButtons = document.getElementsByTagName('button');
// console.log(allButtons);
// console.log(document.getElementsByClassName('btn'));

// CSS Variables defined in the root element which we can get with documentElement property
// we can change css variable with use of setProperty method
// document.documentElement.style.setProperty('--color-primary', 'orangered');

// Attributes
// const logo = document.querySelector('.nav__logo');
// console.log(logo.alt);
// console.log(logo.src);
// console.log(logo.className);

// logo.alt = 'Beautiful minamilist logo';

// console.log(logo.getAttribute('designer'));
// console.log(logo.designer);

// logo.setAttribute('company', 'Bankist');
// console.log(logo.getAttribute('company'));

// const link = document.querySelector('.twitter-link');
// console.log(link.href);
// console.log(link.getAttribute('href'));

// Data-attributes
// console.log(logo.dataset.versionNumber);

// Classes
// logo.classList.add('c');
// logo.classList.remove('c');
// logo.classList.toggle('c');
// console.log(logo.classList.contains('c'));

// const h1 = document.querySelector('h1');
// function con(e) {
//   console.log('mouse clicked');
// }
// h1.addEventListener('mouseenter', con);
// setTimeout(() => h1.removeEventListener('mouseenter', con), 3000);

// const randomInt = (min, max) =>
//   Math.trunc(Math.random() * (max - min + 1) + min);

// const randomColor = () =>
//   `rgb(${randomInt(0, 255)},${randomInt(0, 255)}, ${randomInt(0, 255)})`;

// document.querySelector('.nav__link').addEventListener('click', function (e) {
//   this.style.backgroundColor = randomColor();
//   console.log('LINK', e.target, e.currentTarget);
//   console.log(this === e.currentTarget);

//   // Stop propogation
//   e.stopPropagation();
// });

// document.querySelector('.nav__links').addEventListener('click', function (e) {
//   this.style.backgroundColor = randomColor();
//   console.log('CONTAINER', e.target, e.currentTarget);
//   console.log(this === e.currentTarget);
// });

// document.querySelector('.nav').addEventListener(
//   'click',
//   function (e) {
//     this.style.backgroundColor = randomColor();
//     console.log('NAV', e.target, e.currentTarget);
//     console.log(this === e.currentTarget);
//   },
//   true, //     ⬇️
// ); //          ⬇️
//             ⬇️
// here true - means that the event listener will no longer listen to bubbling event and will only listen to capturing event, i have attached an image in the img folder for this dom explaination, refer to that

const h1 = document.querySelector('h1');
// DOM Traversing

// Going downwards: child
// console.log(h1.querySelectorAll('.highlight'));
// console.log(h1.childNodes);
// console.log(h1.children);
// console.log(h1.firstChild);
// console.log(h1.firstElementChild); // span element
// h1.firstElementChild.style.color = 'white';
// h1.lastElementChild.style.color = 'black';
// console.log(h1.closest('.header'));

// Going upwards: parents
// console.log(h1.parentNode);
// console.log(h1.parentElement);

// Going Sideways: siblings
// console.log(h1.nextElementSibling);
// console.log(h1.nextSibling);
// console.log(h1.previousSibling);
// console.log(h1.previousElementSibling);

// Tabbed Component
document
  .querySelector('.operations__tab-container')
  .addEventListener('click', function (e) {
    const tab = e.target;

    if (!e.target.classList.contains('btn')) return;

    const tabContent = document.querySelector(
      `.operations__content--${tab.dataset.tab}`,
    );
    const currentTab = document.querySelector('.operations__tab--active');
    const currentContent = document.querySelector(
      '.operations__content--active',
    );

    // removing active classes from current active elements
    currentTab.classList.remove('operations__tab--active');
    currentContent.classList.remove('operations__content--active');

    // adding active classes to clicked tab
    e.target.classList.add('operations__tab--active');
    tabContent.classList.add('operations__content--active');
  });

// Bluring nav on mouse hover on nav link

function changeBlur(e) {
  if (e.target.classList.contains('nav__link')) {
    const link = e.target;
    const siblings = link.closest('.nav').querySelectorAll('.nav__link');
    const logo = link.closest('.nav').querySelector('img');
    siblings.forEach(el => {
      if (el !== link) el.style.opacity = this;
    });
    logo.style.opacity = this;
  }
}

nav.addEventListener('mouseover', changeBlur.bind(0.5));
nav.addEventListener('mouseout', changeBlur.bind(1));

// Sticky Navigation
// const initialCoords = section1.getBoundingClientRect();

// window.addEventListener('scroll', function () {
//   if (window.scrollY > initialCoords.y) nav.classList.add('sticky');
//   else nav.classList.remove('sticky');
// });

const navHeight = nav.getBoundingClientRect().height;
// Intersection Obeserver API
const stickyNav = function (entries) {
  const [entry] = entries;
  if (!entry.isIntersecting) nav.classList.add('sticky');
  else nav.classList.remove('sticky');
};

const headerObserver = new IntersectionObserver(stickyNav, {
  root: null,
  threshold: 0,
  rootMargin: `-${navHeight}px`, // trigger just as nav would overlap
});
headerObserver.observe(header);

// Section Revealing as you scroll
function revealSection(entries, observer) {
  entries.forEach(entry => {
    // console.log(entry);
    if (!entry.isIntersecting) return;
    entry.target.classList.remove('section--hidden');
    observer.unobserve(entry.target);
  });
  // console.log(entries);
}

const sectionObeserver = new IntersectionObserver(revealSection, {
  root: null,
  threshold: 0.15,
});

allSections.forEach(section => {
  sectionObeserver.observe(section);
  // section.classList.add('section--hidden');
});

// Lazy Loading Images

const imgTargets = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver(
  function (entries, observer) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.src = entry.target.dataset.src;
      entry.target.addEventListener('load', function () {
        entry.target.classList.remove('lazy-img');
      });
      observer.unobserve(entry.target);
    });
  },
  {
    root: null,
    threshold: 0,
  },
);
imgTargets.forEach(img => {
  imageObserver.observe(img);
});

// Slider Component
const slides = document.querySelectorAll('.slide');
const slider = document.querySelector('.slider');
const btnRight = document.querySelector('.slider__btn--right');
const btnLeft = document.querySelector('.slider__btn--left');

let curSlide = 0;
let maxSlide = slides.length - 1;

function createDots() {
  slides.forEach((_, i) => {
    dotContainer.insertAdjacentHTML(
      'beforeend',
      `<button class="dots__dot" data-slide=${i}></button>`,
    );
  });
}
createDots();

function activateDots(slide) {
  document
    .querySelectorAll('.dots__dot')
    .forEach(dot => dot.classList.remove('dots__dot--active'));
  document
    .querySelector(`.dots__dot[data-slide="${slide}"]`)
    .classList.add('dots__dot--active');
}

function gotoSlide(slide) {
  slides.forEach(
    (s, i) => (s.style.transform = `translateX(${100 * (i - slide)}%)`),
  );
}

function prevSlide() {
  if (curSlide === 0) curSlide = maxSlide;
  else curSlide--;
  gotoSlide(curSlide);
  activateDots(curSlide);
}

function nextSlide() {
  if (curSlide == maxSlide) curSlide = 0;
  else curSlide++;
  gotoSlide(curSlide);
  activateDots(curSlide);
}

gotoSlide(curSlide);

btnRight.addEventListener('click', nextSlide);
btnLeft.addEventListener('click', prevSlide);

document.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowLeft') prevSlide();
  if (e.key === 'ArrowRight') nextSlide();
});

dotContainer.addEventListener('click', function (e) {
  if (e.target.classList.contains('dots__dot')) {
    const { slide } = e.target.dataset;
    gotoSlide(slide);
    activateDots(slide);
  }
});
