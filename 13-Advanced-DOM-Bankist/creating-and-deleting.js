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
