let resizeTimer;

window.addEventListener('resize', () => {
  // Clear the timer every time the window moves
  clearTimeout(resizeTimer);
  
  // Wait 250ms after the user stops resizing to execute
  resizeTimer = setTimeout(() => {
    console.log(`Resized width: ${window.innerWidth}px`);
  }, 250);
});