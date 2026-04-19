# 📘 DOM Manipulation Notes

## 📑 Table of Contents

- [1. Querying the DOM](#1-querying-the-dom)
- [2. Event Listeners](#2-event-listeners)
- [3. Class Manipulation](#3-class-manipulation)
- [4. Creating and Inserting Elements](#4-creating-and-inserting-elements)
- [5. Removing Elements](#5-removing-elements)
- [6. Inline Styles](#6-inline-styles)
- [7. Computed Styles](#7-computed-styles)
- [8. Attributes](#8-attributes)
- [9. Data Attributes](#9-data-attributes)
- [10. Smooth Scrolling](#10-smooth-scrolling)
- [11. getBoundingClientRect](#11-getboundingclientrect)
- [12. Event Propagation and stopPropagation](#12-event-propagation-and-stoppropagation)
- [13. setTimeout](#13-settimeout)
- [14. removeEventListener](#14-removeeventlistener)
- [15. Intersection Observer API](#15-intersection-observer-api)

---

## 1. Querying the DOM

### `document.querySelector(selector)`

Selects the **first** element that matches the given CSS selector.

- **Parameter**: `selector` — A CSS selector string (e.g. `'.modal'`, `'#section--1'`, `'h1'`)
- **Returns**: The first matching `Element`, or `null` if not found

```js
const modal = document.querySelector('.modal');
const section1 = document.querySelector('#section--1');
const h1 = document.querySelector('h1');
```

---

### `document.querySelectorAll(selector)`

Selects **all** elements matching the CSS selector and returns a static `NodeList`.

- **Parameter**: `selector` — A CSS selector string
- **Returns**: A `NodeList` of all matching elements

```js
const allSections = document.querySelectorAll('.section');
const btnsOpenModal = document.querySelectorAll('.btn--show-modal');
```

---

### `document.getElementsByTagName(tagName)`

Returns a **live** `HTMLCollection` of elements with the given tag name. Updates automatically when DOM changes.

- **Parameter**: `tagName` — A tag name string (e.g. `'button'`, `'div'`)
- **Returns**: A live `HTMLCollection`

```js
const allButtons = document.getElementsByTagName('button');
```

---

### `document.getElementsByClassName(className)`

Returns a **live** `HTMLCollection` of elements with the given class name.

- **Parameter**: `className` — A class name string
- **Returns**: A live `HTMLCollection`

```js
const btns = document.getElementsByClassName('btn');
```

---

## 2. Event Listeners

### `element.addEventListener(event, callback)`

Attaches an event handler to an element.

- **Parameters**:
  - `event` — A string like `'click'`, `'keydown'`, `'mouseenter'`
  - `callback` — A function executed when the event fires; receives an `Event` object
- **Returns**: `undefined`

```js
btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});
```

---

## 3. Class Manipulation

### `element.classList.add(className)`

Adds one or more class names to the element.

```js
modal.classList.add('hidden');
logo.classList.add('c');
```

---

### `element.classList.remove(className)`

Removes one or more class names from the element.

```js
modal.classList.remove('hidden');
logo.classList.remove('c');
```

---

### `element.classList.toggle(className)`

Adds the class if absent, removes it if present.

```js
logo.classList.toggle('c');
```

---

### `element.classList.contains(className)`

Returns `true` if the element has the class, otherwise `false`.

```js
if (!modal.classList.contains('hidden')) {
  closeModal();
}
```

---

## 4. Creating and Inserting Elements

### `document.createElement(tagName)`

Creates a new HTML element in memory (not yet inserted into DOM).

- **Parameter**: `tagName` — Tag name string like `'div'`, `'p'`, `'button'`
- **Returns**: A new `HTMLElement`

```js
const message = document.createElement('div');
message.classList.add('cookie-message');
message.innerHTML =
  'We use cookies. <button class="btn--close-cookie">Got it!</button>';
```

---

### `element.innerHTML`

Sets or gets the HTML content inside an element.

```js
message.innerHTML =
  'We use cookies for improved functionality and analytics. <button class="btn btn--close-cookie">Got it!</button>';
```

---

### `parent.append(child)`

Inserts the child element **as the last child** of the parent.

```js
header.append(message);
```

---

### `parent.prepend(child)`

Inserts the child element **as the first child** of the parent.

```js
header.prepend(message);
```

---

### `element.before(node)` / `element.after(node)`

Inserts a node **before** or **after** the element (as a sibling).

```js
header.before(message);
header.after(message);
```

---

### `element.cloneNode(deep)`

Creates a copy of the element. Pass `true` to clone all child nodes too.

- **Parameter**: `deep` — Boolean; `true` = deep clone, `false` = shallow

```js
header.append(message.cloneNode(true));
```

---

## 5. Removing Elements

### `element.remove()`

Removes the element from the DOM entirely.

```js
const cookieButton = document.querySelector('.btn--close-cookie');
cookieButton.addEventListener('click', function () {
  message.remove();
});
```

---

## 6. Inline Styles

### `element.style.propertyName`

Gets or sets an **inline** CSS style on an element. Use camelCase for property names.

```js
message.style.backgroundColor = '#37383d';
message.style.width = '120%';
message.style.height =
  Number.parseFloat(getComputedStyle(message).height, 10) + 40 + 'px';
```

---

### `element.style.setProperty(property, value)`

Sets a CSS custom property (variable) or any CSS property by string name.

```js
document.documentElement.style.setProperty('--color-primary', 'orangered');
```

---

## 7. Computed Styles

### `getComputedStyle(element)`

Returns a `CSSStyleDeclaration` object with all the **computed** (final applied) CSS styles of an element, including styles from stylesheets.

- **Parameter**: `element` — The DOM element to inspect
- **Returns**: A `CSSStyleDeclaration` object

```js
console.log(getComputedStyle(message).color);
console.log(getComputedStyle(message).height);

// Use it to calculate new heights
message.style.height =
  Number.parseFloat(getComputedStyle(message).height, 10) + 40 + 'px';
```

---

## 8. Attributes

### `element.getAttribute(name)`

Returns the value of a specified attribute on the element, including **non-standard** attributes.

```js
console.log(logo.getAttribute('designer')); // custom attribute
console.log(link.getAttribute('href')); // relative path
```

---

### `element.setAttribute(name, value)`

Sets the value of an attribute. Creates it if it doesn't exist.

```js
logo.setAttribute('company', 'Bankist');
```

---

### Direct property access

Standard attributes like `alt`, `src`, `className`, `href` can be accessed directly as properties (returns absolute URLs for `src`/`href`).

```js
console.log(logo.alt);
console.log(logo.src); // absolute URL
console.log(logo.className);

logo.alt = 'Beautiful minimalist logo';
```

---

## 9. Data Attributes

### `element.dataset.attributeName`

Accesses custom `data-*` attributes via the `dataset` property. Attribute name is camelCased.

- HTML: `data-version-number="3.0"` → JS: `element.dataset.versionNumber`

```js
console.log(logo.dataset.versionNumber);
```

---

## 10. Smooth Scrolling

### `element.scrollIntoView(options)`

Scrolls the page so the element is visible in the viewport.

The viewport is the visible area of a web page in a browser window. It's the region where your content is displayed and interactive.

**Key concepts**:

`Desktop viewport` : The area bounded by the browser window (excluding scrollbars, address bar, etc.)

`Mobile viewport` : Typically narrower than the device's physical width—usually between 320px–768px wide

`Viewport meta tag` : Needed in HTML to control how pages render on mobile devices:

**Common uses in CSS**:

`Viewport units` : vw (viewport width), vh (viewport height), vmin, vmax for responsive sizing

`Media queries` : Detect viewport width to apply different styles

`Example` : If your browser window is 1200px wide, that's your desktop viewport. On a phone at 375px wide, that's the mobile viewport. Content reflows or scales based on the viewport size.

- **Parameter**: `options` object:
  - `behavior`: `'smooth'` for animated scroll, `'auto'` for instant

```js
const section1 = document.querySelector('#section--1');
const btnScrollTo = document.querySelector('.btn--scroll-to');

btnScrollTo.addEventListener('click', function () {
  section1.scrollIntoView({ behavior: 'smooth' });
});
```

---

### `window.scrollTo(options)` (older approach)

Scrolls the window to a specific coordinate.

```js
window.scrollTo({
  left: s1coords.x + window.pageXOffset,
  top: s1coords.y + window.pageYOffset,
  behavior: 'smooth',
});
```

---

### `window.pageXOffset` / `window.pageYOffset`

Returns how many pixels the document has been scrolled horizontally and vertically.

```js
console.log('Current scroll (X/Y)', window.pageXOffset, pageYOffset);
```

---

## 11. getBoundingClientRect

### `element.getBoundingClientRect()`

Returns a `DOMRect` object with the element's size and position **relative to the viewport**.

- **Returns**: Object with `top`, `left`, `right`, `bottom`, `width`, `height`, `x`, `y`

```js
const s1coords = section1.getBoundingClientRect();
console.log(s1coords);
// { top: 620, left: 0, width: 1440, height: 900, ... }

// Add scroll offset to get absolute page position:
const absoluteTop = s1coords.top + window.pageYOffset;
```

---

## 12. Event Propagation and stopPropagation

### Event Bubbling

By default, events **bubble up** the DOM tree — a click on a child element also triggers click handlers on all ancestor elements.

- `e.target` — The element that **originally triggered** the event
- `e.currentTarget` — The element the **current handler** is attached to (`=== this`)

```js
document.querySelector('.nav__link').addEventListener('click', function (e) {
  console.log('LINK', e.target, e.currentTarget);
  console.log(this === e.currentTarget); // true
});

document.querySelector('.nav__links').addEventListener('click', function (e) {
  console.log('CONTAINER', e.target, e.currentTarget);
});

document.querySelector('.nav').addEventListener('click', function (e) {
  console.log('NAV', e.target, e.currentTarget);
});
```

---

### `e.stopPropagation()`

Stops the event from bubbling further up the DOM tree. Handlers on ancestor elements will **not** be called.

```js
document.querySelector('.nav__link').addEventListener('click', function (e) {
  this.style.backgroundColor = randomColor();
  e.stopPropagation(); // prevents .nav__links and .nav handlers from firing
});
```

---

## 13. setTimeout

### `setTimeout(callback, delay)`

Executes a function **once** after a specified delay (in milliseconds).

- **Parameters**:
  - `callback` — Function to run after the delay
  - `delay` — Time in milliseconds

```js
setTimeout(() => h1.removeEventListener('mouseenter', con), 3000);
// Removes the event listener after 3 seconds
```

---

## 14. removeEventListener

### `element.removeEventListener(event, handler)`

Removes a previously attached event listener. The **exact same function reference** must be passed.

- **Parameters**:
  - `event` — Event name string
  - `handler` — The **same named function** that was passed to `addEventListener`

> ⚠️ Anonymous functions (arrow functions defined inline) **cannot** be removed — always use a named function reference.

```js
const h1 = document.querySelector('h1');

function con(e) {
  console.log('mouse clicked');
}

h1.addEventListener('mouseenter', con);

// Remove after 3 seconds
setTimeout(() => h1.removeEventListener('mouseenter', con), 3000);
```

---

## 15. Intersection Observer API

Watches for when an element **enters or exits the viewport** (or a specified root element). Fires a callback when visibility crosses a defined threshold — without needing scroll event listeners.

### `new IntersectionObserver(callback, options)`

Creates a new observer instance.

- **Parameters**:
  - `callback` — Function called whenever the observed element crosses a threshold; receives `entries` (array of `IntersectionObserverEntry`) and the `observer` itself
  - `options` — Configuration object (see below)
- **Returns**: An `IntersectionObserver` instance

---

### Options

| Option       | Type               | Description                                                                                     |
| ------------ | ------------------ | ----------------------------------------------------------------------------------------------- |
| `root`       | Element or `null`  | The reference container. `null` uses the **viewport**                                           |
| `threshold`  | Number or Number[] | Percentage(s) of visibility at which the callback fires. `0.1` = 10%, `1` = 100%                |
| `rootMargin` | String             | Margin around the root (like CSS shorthand). Shrinks/expands the detection area. e.g. `'-90px'` |

---

### `observer.observe(targetElement)`

Starts watching the given element.

```js
observer.observe(section1);
```

---

### `observer.unobserve(targetElement)`

Stops watching a specific element (useful for one-time triggers like lazy loading).

```js
observer.unobserve(entry.target);
```

---

### Full Setup Example

```js
const obsCallback = function (entries, observer) {
  entries.forEach(entry => {
    console.log(entry);
  });
};

const obsOptions = {
  root: null, // use the viewport
  threshold: 0.1, // fire when 10% of the target is visible
};

const observer = new IntersectionObserver(obsCallback, obsOptions);
observer.observe(section1);
```

**How it flows:**

```
User scrolls → section1 crosses 10% visibility → obsCallback fires → entry logged
```

---

### `IntersectionObserverEntry` Properties

Each `entry` in the callback contains:

| Property                   | Description                                                |
| -------------------------- | ---------------------------------------------------------- |
| `entry.isIntersecting`     | `true` if the element is currently visible within the root |
| `entry.target`             | The observed DOM element                                   |
| `entry.intersectionRatio`  | The fraction (0–1) of the element currently visible        |
| `entry.boundingClientRect` | The element's size/position (like `getBoundingClientRect`) |

---

### Real-World Use Cases

**Sticky navbar** — hide/show nav when the hero section scrolls out:

```js
const header = document.querySelector('.header');
const nav = document.querySelector('.nav');
const navHeight = nav.getBoundingClientRect().height;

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
```

---

**Lazy loading images** — load full image only when near viewport:

```js
const imgTargets = document.querySelectorAll('img[data-src]');

const loadImg = function (entries, observer) {
  const [entry] = entries;
  if (!entry.isIntersecting) return;

  entry.target.src = entry.target.dataset.src; // swap in real src
  entry.target.addEventListener('load', () =>
    entry.target.classList.remove('lazy-img'),
  );
  observer.unobserve(entry.target); // stop watching once loaded
};

const imgObserver = new IntersectionObserver(loadImg, {
  root: null,
  threshold: 0,
  rootMargin: '200px', // start loading 200px before it enters view
});

imgTargets.forEach(img => imgObserver.observe(img));
```

---

**Threshold as an array** — fire at multiple visibility points:

```js
const obsOptions = {
  root: null,
  threshold: [0, 0.25, 0.5, 0.75, 1], // fires 5 times as element scrolls in
};
```

> ⚠️ Unlike scroll event listeners, the Intersection Observer is **non-blocking** — it runs asynchronously and doesn't hurt performance even with many observed elements.

---
