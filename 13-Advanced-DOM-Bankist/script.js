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
const nav = document.querySelector('.nav__links');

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

  // The viewport is the visible area of a web page in a browser window. It's the region where your content is displayed and interactive.

  // Key concepts:
  // Desktop viewport: The area bounded by the browser window (excluding scrollbars, address bar, etc.)
  // Mobile viewport: Typically narrower than the device's physical width—usually between 320px–768px wide
  // Viewport meta tag: Needed in HTML to control how pages render on mobile devices:

  // Common uses in CSS:
  // Viewport units: vw (viewport width), vh (viewport height), vmin, vmax for responsive sizing
  // Media queries: Detect viewport width to apply different styles
  // Example: If your browser window is 1200px wide, that's your desktop viewport. On a phone at 375px wide, that's the mobile viewport. Content reflows or scales based on the viewport size.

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

nav.addEventListener('click', function (e) {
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

// Creating and inserting elements
const message = document.createElement('div');
message.classList.add('cookie-message');
message.innerHTML =
  'We use cookies for improved functionality and analytics. <button class="btn btn--close-cookie">Got it!</button>';
// only inserted once
// header.prepend(message);
header.append(message);

// header.before(message);
// header.after(message);

// if want to add more than once
// header.append(message.cloneNode(true));

// deleting an element
const cookieButton = document.querySelector('.btn--close-cookie');
cookieButton.addEventListener('click', function () {
  // deletes an element
  message.remove();
});

message.style.backgroundColor = '#37383d';
message.style.width = '103.5%';

// to get style from css files
// console.log(getComputedStyle(message).color);
// console.log(getComputedStyle(message).height);

// 10 is base
message.style.height =
  Number.parseFloat(getComputedStyle(message).height, 10) + 40 + 'px';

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

// DOM Traversing
const h1 = document.querySelector('h1');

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
    console.log(siblings);

    siblings.forEach(el => {
      if (el !== link) el.style.opacity = this;
    });
    logo.style.opacity = this;
  }
}

nav.addEventListener('mouseover', changeBlur.bind(0.5));
nav.addEventListener('mouseout', changeBlur.bind(1));
