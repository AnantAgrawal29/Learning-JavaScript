// Intersection Obeserver API
const obsCallback = function (entries, observer) {
  entries.forEach(entry => {
    console.log(entry);
  });
  // console.log(observer);
};

// This code watches for when an element enters or exits the viewport (visible area of the browser).

// Three main parts:

// 1. The Callback (obsCallback)
// Fires whenever the observed element crosses the threshold. It receives entries (an array of observed elements) and logs each one — in real use, you'd do something like add/remove a CSS class here.

// 2. The Options (obsOptions)
// root: null — uses the viewport as the reference area (instead of a specific element)
// threshold: 0.1 — callback fires when 10% of the target is visible/hidden

// 3. The Observer
// new IntersectionObserver(callback, options) — creates the watcher
// .observe(section1) — tells it what to watch (the section1 element)

// How it flows:
// User scrolls → section1 crosses 10% visibility → obsCallback fires → entry logged

// Common real-world uses:
// Sticky navbars (appear when hero section scrolls out)
// Lazy loading images
// Scroll-based animations
// Infinite scroll / pagination triggers

// The key insight is that threshold can be an array like [0, 0.25, 0.5, 0.75, 1] to fire at multiple points as the user scrolls through an element.

const obsOptions = {
  root: null,
  threshold: [0, 0.2], // intersectionRatio & isIntersecting property 0 when isVisble will be set to false but isIntersecting will be set to true
};
const observer = new IntersectionObserver(obsCallback, obsOptions);

observer.observe(section1);
// output
// IntersectionObserverEntry {time: 1069, rootBounds: DOMRectReadOnly, boundingClientRect: DOMRectReadOnly, intersectionRect: DOMRectReadOnly, isIntersecting: true, …}
// boundingClientRect : DOMRectReadOnly
//                        bottom : 2127.3611450195312
//                        height : 1405.5833740234375,
//                          left : 0,
//                         right : 1093.3333740234375,
//                           top : 721.7777709960938,
//                         width : 1093.3333740234375,
//                             x : 0,
//                             y : 721.777770996093,
//                      DOMRectReadOnly
// intersectionRatio : 0.10244856774806976
// intersectionRect : DOMRectReadOnly {x: 0, y: 721.7777709960938, width: 1093.3333740234375, height: 144, top: 721.7777709960938, …}
// isIntersecting : true
// isVisible : false
// rootBounds : DOMRectReadOnly {x: 0, y: 0, width: 1093.3333740234375, height: 865.7777709960938, top: 0, …}
// target : section#section--1.section
// time : 1069
// [[Prototype]]
// IntersectionObserverEntry
