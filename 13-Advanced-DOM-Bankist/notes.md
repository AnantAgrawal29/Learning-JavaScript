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
- [16. DOM Traversing](#16-dom-traversing)
- [17. Event Delegation](#17-event-delegation)
- [18. closest()](#18-closest)
- [19. bind() — Passing Arguments to Event Handlers](#19-bind--passing-arguments-to-event-handlers)
- [20. insertAdjacentHTML](#20-insertadjacenthtml)
- [21. mouseover and mouseout Events](#21-mouseover-and-mouseout-events)
- [22. Keyboard Navigation (ArrowLeft / ArrowRight)](#22-keyboard-navigation-arrowleft--arrowright)
- [23. Tabbed Component Pattern](#23-tabbed-component-pattern)
- [24. Slider Component Pattern](#24-slider-component-pattern)
- [16. Event Delegation](#16-event-delegation)
- [17. DOM Traversing](#17-dom-traversing)
- [18. Function.prototype.bind()](#18-functionprototypebind)
- [19. Mouse Events — mouseover and mouseout](#19-mouse-events--mouseover-and-mouseout)
- [20. e.preventDefault()](#20-epreventdefault)
- [21. Event Capturing Phase](#21-event-capturing-phase)
- [22. insertAdjacentHTML](#22-insertadjacenthtml)
- [23. Tabbed Component Pattern](#23-tabbed-component-pattern)
- [24. Slider Component Pattern](#24-slider-component-pattern)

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

---

## 16. DOM Traversing

DOM traversing means navigating the DOM tree from a known element to its relatives — children, parents, or siblings — without querying the whole document.

### Going Downwards (Children)

```js
h1.querySelectorAll('.highlight'); // all matching descendants (any depth)
h1.childNodes; // all child nodes (incl. text, comments)
h1.children; // live HTMLCollection of direct element children
h1.firstChild; // first node (may be a text node)
h1.firstElementChild; // first child that is an element
h1.lastElementChild; // last child that is an element

// Example — style first and last child:
h1.firstElementChild.style.color = 'white';
h1.lastElementChild.style.color = 'black';
```

---

### Going Upwards (Parents)

```js
h1.parentNode; // immediate parent node
h1.parentElement; // immediate parent element (usually same as parentNode)
h1.closest('.header'); // nearest ancestor matching the selector (see Section 18)
```

---

### Going Sideways (Siblings)

Only **direct** siblings are accessible:

```js
h1.nextElementSibling; // next sibling that is an element
h1.previousElementSibling; // previous sibling that is an element
h1.nextSibling; // next sibling node (may be text node)
h1.previousSibling; // previous sibling node (may be text node)
```

> 💡 To get **all** siblings, go up to the parent and then read `.children`:
>
> ```js
> [...h1.parentElement.children].forEach(el => {
>   if (el !== h1) el.style.opacity = 0.5;
> });
> ```

---

## 17. Event Delegation

Instead of attaching the same event handler to many elements, attach **one handler to a common parent** and check which child triggered it using `e.target`.

**Why use it:**

- Better performance (one listener vs. many)
- Works for elements added to the DOM dynamically later

**Pattern:**

1. Add event listener to the **parent**
2. Check `e.target` to identify the clicked child
3. Act only if it matches what you want

```js
// ❌ Without delegation — attaches N listeners
document.querySelectorAll('.nav__link').forEach(function (el) {
  el.addEventListener('click', function (e) {
    e.preventDefault();
    const id = this.getAttribute('href');
    document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
  });
});

// ✅ With delegation — one listener on the parent
document.querySelector('.nav__links').addEventListener('click', function (e) {
  e.preventDefault();
  if (e.target.classList.contains('nav__link')) {
    const id = e.target.getAttribute('href');
    document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
  }
});
```

> ⚠️ Always guard with an `if` check on `e.target` — clicks on the parent container itself (the gap between links) should be ignored.

---

## 18. closest()

### `element.closest(selector)`

Traverses **upwards** from the element through its ancestors and returns the **nearest** one that matches the CSS selector. The element itself is also checked.

- **Parameter**: `selector` — A CSS selector string
- **Returns**: The nearest matching ancestor `Element`, or `null` if none found

Think of it as the **opposite of `querySelector`** — `querySelector` goes _down_, `closest()` goes _up_.

```js
// Find the nearest .nav ancestor of a clicked link
const link = e.target;
const nav = link.closest('.nav');

// Find the nearest tab container
const tab = e.target.closest('.operations__tab-container');
```

**Used in the nav blur effect:**

```js
function changeBlur(e) {
  if (e.target.classList.contains('nav__link')) {
    const link = e.target;
    const siblings = link.closest('.nav').querySelectorAll('.nav__link');
    const logo = link.closest('.nav').querySelector('img');
    // ...
  }
}
```

> 💡 Combine `closest()` with event delegation: find the parent container from within a deeply nested click target.

---

## 19. bind() — Passing Arguments to Event Handlers

### `function.bind(thisArg, ...args)`

Returns a **new function** with `this` permanently set to `thisArg`. Any extra arguments are pre-filled (partial application).

Used in event handlers when you need to pass a value but can't add extra parameters (since the browser always passes the event object as the only argument).

- **Parameter**: `thisArg` — The value `this` will refer to inside the function
- **Returns**: A new bound function

```js
// changeBlur uses `this` as the opacity value
function changeBlur(e) {
  if (e.target.classList.contains('nav__link')) {
    const link = e.target;
    const siblings = link.closest('.nav').querySelectorAll('.nav__link');
    const logo = link.closest('.nav').querySelector('img');

    siblings.forEach(el => {
      if (el !== link) el.style.opacity = this; // `this` is the bound value
    });
    logo.style.opacity = this;
  }
}

// bind() sets `this` to the opacity value we want
nav.addEventListener('mouseover', changeBlur.bind(0.5)); // hover → dim others
nav.addEventListener('mouseout', changeBlur.bind(1)); // leave → restore
```

**Alternative using a wrapper arrow function:**

```js
nav.addEventListener('mouseover', e => changeBlur(e, 0.5));
```

> ⚠️ `bind()` does **not** call the function immediately — it returns a new function. This is what makes it suitable for `addEventListener`.

---

## 20. insertAdjacentHTML

### `element.insertAdjacentHTML(position, htmlString)`

Parses and inserts an HTML string at a specified position relative to the element. Faster than setting `innerHTML` on the parent because it doesn't re-parse existing content.

- **Parameters**:
  - `position` — One of four string positions (see below)
  - `htmlString` — A valid HTML string to insert
- **Returns**: `undefined`

**Position values:**

| Position        | Where it inserts                              |
| --------------- | --------------------------------------------- |
| `'beforebegin'` | Before the element itself (as a prev sibling) |
| `'afterbegin'`  | Inside the element, before its first child    |
| `'beforeend'`   | Inside the element, after its last child      |
| `'afterend'`    | After the element itself (as a next sibling)  |

```js
// Used in the slider to dynamically create dot buttons
slides.forEach((_, i) => {
  dotContainer.insertAdjacentHTML(
    'beforeend',
    `<button class="dots__dot" data-slide=${i}></button>`,
  );
});
```

> 💡 The `_` in `(_, i)` is a convention for "I don't need this parameter" — the slide element is unused, only the index `i` matters here.

---

## 21. mouseover and mouseout Events

### `'mouseover'` / `'mouseout'`

- `mouseover` — fires when the mouse **enters** an element or any of its children
- `mouseout` — fires when the mouse **leaves** an element or any of its children

These **bubble**, which makes them work with event delegation on a parent element.

> Compare with `mouseenter` / `mouseleave` — those do **not** bubble and only fire on the element itself.

```js
nav.addEventListener('mouseover', changeBlur.bind(0.5));
nav.addEventListener('mouseout', changeBlur.bind(1));
```

| Event        | Bubbles | Fires on children? |
| ------------ | ------- | ------------------ |
| `mouseover`  | ✅ Yes  | ✅ Yes             |
| `mouseout`   | ✅ Yes  | ✅ Yes             |
| `mouseenter` | ❌ No   | ❌ No              |
| `mouseleave` | ❌ No   | ❌ No              |

---

## 22. Keyboard Navigation (ArrowLeft / ArrowRight)

### `e.key` — Reading Specific Keys

Inside a `keydown` listener, `e.key` gives the name of the pressed key as a string.

```js
document.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowLeft') prevSlide();
  if (e.key === 'ArrowRight') nextSlide();
});
```

**Common key values:**

| Key pressed | `e.key` value  |
| ----------- | -------------- |
| Left arrow  | `'ArrowLeft'`  |
| Right arrow | `'ArrowRight'` |
| Up arrow    | `'ArrowUp'`    |
| Down arrow  | `'ArrowDown'`  |
| Escape      | `'Escape'`     |
| Enter       | `'Enter'`      |
| Space       | `' '`          |

> 💡 Always attach keyboard listeners to `document`, not a specific element, so they work regardless of what's focused.

---

## 23. Tabbed Component Pattern

A tabbed component shows one content panel at a time based on which tab button is clicked. Uses event delegation + `data-*` attributes to link tabs to content.

**Key techniques used:**

- Event delegation on the tab container
- `data-tab` attribute to identify which content panel to show
- Removing the active class from the currently active tab/content before adding it to the new one

```js
document
  .querySelector('.operations__tab-container')
  .addEventListener('click', function (e) {
    const tab = e.target;

    // Guard: ignore clicks that aren't on a tab button
    if (!e.target.classList.contains('btn')) return;

    // Find the content panel linked to this tab via data-tab attribute
    const tabContent = document.querySelector(
      `.operations__content--${tab.dataset.tab}`,
    );

    // Get currently active tab and content
    const currentTab = document.querySelector('.operations__tab--active');
    const currentContent = document.querySelector(
      '.operations__content--active',
    );

    // Deactivate current
    currentTab.classList.remove('operations__tab--active');
    currentContent.classList.remove('operations__content--active');

    // Activate clicked tab and its content
    e.target.classList.add('operations__tab--active');
    tabContent.classList.add('operations__content--active');
  });
```

**Flow:**

```
Click tab btn → read data-tab → find matching content panel
  → remove active from old tab + content
  → add active to new tab + content
```

---

## 24. Slider Component Pattern

A slider displays multiple slides side-by-side (off-screen) and moves them into view using `translateX`. Only the slide at position `0%` is visible.

### Core Idea — `translateX` positioning

Each slide is positioned using a percentage of its own width:

```
Slide 0: translateX(0%)    → visible
Slide 1: translateX(100%)  → off-screen right
Slide 2: translateX(200%)  → further right
```

When moving to slide 1:

```
Slide 0: translateX(-100%) → off-screen left
Slide 1: translateX(0%)    → visible
Slide 2: translateX(100%)  → off-screen right
```

### Implementation

```js
const slides = document.querySelectorAll('.slide');
const btnRight = document.querySelector('.slider__btn--right');
const btnLeft = document.querySelector('.slider__btn--left');
const dotContainer = document.querySelector('.dots');

let curSlide = 0;
const maxSlide = slides.length - 1;

// Position all slides based on current index
function gotoSlide(slide) {
  slides.forEach(
    (s, i) => (s.style.transform = `translateX(${100 * (i - slide)}%)`),
  );
}

function nextSlide() {
  if (curSlide === maxSlide)
    curSlide = 0; // wrap around
  else curSlide++;
  gotoSlide(curSlide);
  activateDots(curSlide);
}

function prevSlide() {
  if (curSlide === 0)
    curSlide = maxSlide; // wrap around
  else curSlide--;
  gotoSlide(curSlide);
  activateDots(curSlide);
}

// Button controls
btnRight.addEventListener('click', nextSlide);
btnLeft.addEventListener('click', prevSlide);

// Keyboard controls
document.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowLeft') prevSlide();
  if (e.key === 'ArrowRight') nextSlide();
});
```

---

### Dot Indicators

Dots are created dynamically and linked to slides via `data-slide`. Event delegation handles dot clicks.

```js
// Create dots
function createDots() {
  slides.forEach((_, i) => {
    dotContainer.insertAdjacentHTML(
      'beforeend',
      `<button class="dots__dot" data-slide="${i}"></button>`,
    );
  });
}

// Highlight the active dot
function activateDots(slide) {
  document
    .querySelectorAll('.dots__dot')
    .forEach(dot => dot.classList.remove('dots__dot--active'));

  document
    .querySelector(`.dots__dot[data-slide="${slide}"]`)
    .classList.add('dots__dot--active');
}

// Click on a dot → jump to that slide
dotContainer.addEventListener('click', function (e) {
  if (e.target.classList.contains('dots__dot')) {
    const { slide } = e.target.dataset; // destructure data-slide
    gotoSlide(slide);
    activateDots(slide);
  }
});

// Initialize
createDots();
gotoSlide(0);
activateDots(0);
```

**Techniques combined in this pattern:**

- `translateX` for positioning
- `insertAdjacentHTML` for dynamic dot creation
- Event delegation for dot clicks
- `data-*` attributes to link dots → slides
- Keyboard events for arrow key navigation
- Wrap-around logic with `curSlide` state

---
