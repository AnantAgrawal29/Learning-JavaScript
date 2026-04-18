# JavaScript Notes: Functions and Properties Used

This file documents the key functions and properties used in `script.js`.
Each entry includes:

- What it does
- Parameters
- Example from your code

## Index

- [1) Element Selection](#1-element-selection)
- [2) Event Handling](#2-event-handling)
- [3) Class and Element Manipulation](#3-class-and-element-manipulation)
- [4) Styling and Dimensions](#4-styling-and-dimensions)
- [5) Attributes and Data](#5-attributes-and-data)
- [6) Position, Scroll, and Viewport](#6-position-scroll-and-viewport)
- [7) Console and Globals Used](#7-console-and-globals-used)
- [8) Custom Functions in Your File](#8-custom-functions-in-your-file)

## 1) Element Selection

### `document.querySelector(selector)`

Description: Selects the first element matching a CSS selector.

Parameters:

- `selector` (`string`): CSS selector.

Code example:

```javascript
const modal = document.querySelector('.modal');
```

### `document.querySelectorAll(selector)`

Description: Selects all matching elements and returns a static `NodeList`.

Parameters:

- `selector` (`string`): CSS selector.

Code example:

```javascript
const btnsOpenModal = document.querySelectorAll('.btn--show-modal');
```

### `document.getElementsByTagName(tagName)`

Description: Returns a live `HTMLCollection` of elements by tag name.

Parameters:

- `tagName` (`string`): Tag name like `button`, `div`, etc.

Code example:

```javascript
const allButtons = document.getElementsByTagName('button');
```

### `document.getElementsByClassName(className)`

Description: Returns a live `HTMLCollection` of elements by class name.

Parameters:

- `className` (`string`): Class name without `.`.

Code example:

```javascript
// console.log(document.getElementsByClassName('btn'));
```

## 2) Event Handling

### `element.addEventListener(type, listener)`

Description: Registers a function to run when an event occurs.

Parameters:

- `type` (`string`): Event type (e.g., `click`, `keydown`).
- `listener` (`function`): Callback function.

Code example:

```javascript
btnCloseModal.addEventListener('click', closeModal);
```

### `event.preventDefault()`

Description: Prevents default browser behavior (for example, link navigation).

Parameters:

- None

Code example:

```javascript
const openModal = function (e) {
  e.preventDefault();
};
```

### `NodeList.forEach(callback)`

Description: Loops through each item in a `NodeList`.

Parameters:

- `callback` (`function`): Runs for each element.

Code example:

```javascript
btnsOpenModal.forEach(btn => btn.addEventListener('click', openModal));
```

### `event.key`

Description: Property that gives the pressed keyboard key.

Parameters:

- None (read-only property)

Code example:

```javascript
if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
  closeModal();
}
```

### `event.target`

Description: Property that points to the element that triggered the event.

Parameters:

- None (read-only property)

Code example:

```javascript
// console.log(e.target.getBoundingClientRect());
```

## 3) Class and Element Manipulation

### `document.createElement(tagName)`

Description: Creates a new DOM element.

Parameters:

- `tagName` (`string`): HTML tag name.

Code example:

```javascript
const message = document.createElement('div');
```

### `element.classList.add(className)`

Description: Adds one or more CSS classes.

Parameters:

- `className` (`string`, ...): Class(es) to add.

Code example:

```javascript
message.classList.add('cookie-message');
```

### `element.classList.remove(className)`

Description: Removes one or more CSS classes.

Parameters:

- `className` (`string`, ...): Class(es) to remove.

Code example:

```javascript
modal.classList.remove('hidden');
```

### `element.classList.toggle(className)`

Description: Adds class if missing, removes if present.

Parameters:

- `className` (`string`): Class to toggle.

Code example:

```javascript
logo.classList.toggle('c');
```

### `element.classList.contains(className)`

Description: Checks whether an element has a class.

Parameters:

- `className` (`string`): Class to check.

Code example:

```javascript
!modal.classList.contains('hidden');
```

### `element.innerHTML`

Description: Property to get/set HTML content inside an element.

Parameters:

- Set with a `string` of HTML.

Code example:

```javascript
message.innerHTML =
  'We use cookied for improved functionality and analytics. <button class="btn btn--close-cookie">Got it!</button>';
```

### `element.append(node)`

Description: Inserts node(s) as the last child.

Parameters:

- `node` (`Node` or `string`, ...): Content to insert.

Code example:

```javascript
header.append(message);
```

### `element.prepend(node)`

Description: Inserts node(s) as the first child.

Parameters:

- `node` (`Node` or `string`, ...): Content to insert.

Code example:

```javascript
// header.prepend(message);
```

### `element.before(node)`

Description: Inserts node(s) immediately before the element.

Parameters:

- `node` (`Node` or `string`, ...): Content to insert.

Code example:

```javascript
// header.before(message);
```

### `element.after(node)`

Description: Inserts node(s) immediately after the element.

Parameters:

- `node` (`Node` or `string`, ...): Content to insert.

Code example:

```javascript
// header.after(message);
```

### `node.cloneNode(deep)`

Description: Clones a node. If `deep` is `true`, clones descendants too.

Parameters:

- `deep` (`boolean`): Include child nodes or not.

Code example:

```javascript
// header.append(message.cloneNode(true));
```

### `element.remove()`

Description: Removes the element from the DOM.

Parameters:

- None

Code example:

```javascript
message.remove();
```

## 4) Styling and Dimensions

### `element.style.propertyName`

Description: Reads/sets inline CSS styles on an element.

Parameters:

- Assign a CSS value string.

Code example:

```javascript
message.style.backgroundColor = '#37383d';
message.style.width = '120%';
```

### `getComputedStyle(element)`

Description: Returns all resolved CSS styles of an element.

Parameters:

- `element` (`Element`): Target element.

Code example:

```javascript
getComputedStyle(message).height;
```

### `Number.parseFloat(string, radixIgnored)`

Description: Parses a decimal number from a string. (Second argument is not used by `parseFloat`.)

Parameters:

- `string` (`string`): Text containing a number.

Code example:

```javascript
Number.parseFloat(getComputedStyle(message).height, 10) + 40 + 'px';
```

### `document.documentElement`

Description: The root `<html>` element of the page.

Parameters:

- None (property)

Code example:

```javascript
// document.documentElement.style.setProperty('--color-primary', 'orangered');
```

### `style.setProperty(name, value)`

Description: Sets a CSS custom property (or any CSS property) on an element.

Parameters:

- `name` (`string`): CSS property name.
- `value` (`string`): CSS value.

Code example:

```javascript
// document.documentElement.style.setProperty('--color-primary', 'orangered');
```

### `document.documentElement.clientHeight` / `clientWidth`

Description: Viewport height/width in pixels (excluding scrollbars).

Parameters:

- None (properties)

Code example:

```javascript
// document.documentElement.clientHeight
// document.documentElement.clientWidth
```

### Viewport (latest concept note)

Description: The viewport is the visible area of a web page in the browser window. It is not the full document; it is only the currently visible part.

Parameters:

- Not a function (concept based on viewport-related properties like `clientWidth` and `clientHeight`)

Code example:

```javascript
// console.log(
//   'height/width viewport',
//   document.documentElement.clientHeight,
//   document.documentElement.clientWidth,
// );
```

Extra notes:

- Desktop viewport: Visible browser content area.
- Mobile viewport: Usually narrower, and often controlled with the viewport meta tag.
- CSS viewport units: `vw`, `vh`, `vmin`, `vmax`.
- Media queries use viewport width/height to apply responsive styles.

## 5) Attributes and Data

### `element.alt`

Description: Property for image alternative text.

Parameters:

- Set with `string`.

Code example:

```javascript
logo.alt = 'Beautiful minamilist logo';
```

### `element.src`

Description: Property for media/image source URL.

Parameters:

- None when reading, `string` when setting.

Code example:

```javascript
// console.log(logo.src);
```

### `element.className`

Description: Gets/sets full class string on element.

Parameters:

- None when reading, `string` when setting.

Code example:

```javascript
// console.log(logo.className);
```

### `element.getAttribute(name)`

Description: Reads an attribute value from an element.

Parameters:

- `name` (`string`): Attribute name.

Code example:

```javascript
// console.log(link.getAttribute('href'));
```

### `element.setAttribute(name, value)`

Description: Sets an attribute value on an element.

Parameters:

- `name` (`string`): Attribute name.
- `value` (`string`): Attribute value.

Code example:

```javascript
logo.setAttribute('company', 'Bankist');
```

### `element.href`

Description: Property for absolute URL of a link.

Parameters:

- None when reading, `string` when setting.

Code example:

```javascript
// console.log(link.href);
```

### `element.dataset`

Description: Accesses `data-*` attributes as an object.

Parameters:

- None (property)

Code example:

```javascript
// console.log(logo.dataset.versionNumber);
```

## 6) Position, Scroll, and Viewport

### `element.getBoundingClientRect()`

Description: Returns size and position of an element relative to the viewport.

Parameters:

- None

Code example:

```javascript
const s1coords = section1.getBoundingClientRect();
```

### `window.pageXOffset`

Description: Horizontal scroll distance (pixels) from document left.

Parameters:

- None (property)

Code example:

```javascript
// window.pageXOffset
```

### `window.pageYOffset`

Description: Vertical scroll distance (pixels) from document top.

Parameters:

- None (property)

Code example:

```javascript
// window.pageYOffset
```

### `window.pageXOffset` and `window.pageYOffset` vs viewport

Description: `pageXOffset/pageYOffset` tell how far the document has been scrolled. Viewport tells what area is currently visible.

Parameters:

- None (properties)

Code example:

```javascript
// console.log('Current scroll (X/Y)', window.pageXOffset, pageYOffset);
```

Difference summary:

- Viewport: visible window area.
- `pageXOffset/pageYOffset`: scroll position from document origin.
- If you scroll down, viewport size usually stays the same, but `pageYOffset` increases.

### `window.scrollTo(x, y)` and `window.scrollTo(options)`

Description: Scrolls document to exact coordinates.

Parameters:

- `x` (`number`), `y` (`number`), or
- `options` (`object`): `{ left, top, behavior }`

Code example:

```javascript
// window.scrollTo({
//   left: s1coords.x + window.pageXOffset,
//   top: s1coords.y + window.pageYOffset,
//   behavior: 'smooth',
// });
```

### `element.scrollIntoView(options)`

Description: Scrolls so the element becomes visible.

Parameters:

- `options` (`object`): e.g., `{ behavior: 'smooth' }`

Code example:

```javascript
section1.scrollIntoView({ behavior: 'smooth' });
```

## 7) Console and Globals Used

### `console.log(...values)`

Description: Prints values to DevTools console for debugging.

Parameters:

- Any number of values.

Code example:

```javascript
// console.log(s1coords);
```

### `window`

Description: Global browser object for page-level APIs (scroll, viewport, etc.).

Parameters:

- Not a function (global object)

Code example:

```javascript
// window.scrollTo(...)
```

### `document`

Description: Global object representing the HTML document.

Parameters:

- Not a function (global object)

Code example:

```javascript
const header = document.querySelector('.header');
```

## 8) Custom Functions in Your File

### `openModal(e)`

Description: Opens modal and overlay.

Parameters:

- `e` (`Event`): Used for `preventDefault()`.

Code example:

```javascript
const openModal = function (e) {
  e.preventDefault();
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};
```

### `closeModal()`

Description: Closes modal and overlay.

Parameters:

- None

Code example:

```javascript
const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};
```
