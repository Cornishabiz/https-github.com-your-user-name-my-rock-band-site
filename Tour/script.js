// Attach a scroll event listener to the window object so parallax() runs when the user scrolls
window.addEventListener('scroll', function () {
  parallax();
});

function parallax() {
  // window.scrollY returns the vertical number of pixels the document has been scrolled
  var scrolled = window.scrollY;

  // Select the visual background element with the class "background"
  var bg = document.querySelector('.background');

  // Change the CSS "top" vertical position property at 15% of the scroll speed
  // Moving the background upward more slowly than the foreground text creates a smooth parallax depth effect
  if (bg) {
    bg.style.top = -(scrolled * 0.15) + 'px';
  }
}
