const mediaQuery = window.matchMedia('(max-width: 768px)');

// 2. Create a handler function to run when the state changes
function handleScreenChange(e) {
  if (e.matches) {
    // Viewport is 768px or narrower
    console.log('Mobile view active');
  } else {
    // Viewport is wider than 768px
    console.log('Desktop view active');
  }
}

// 3. Attach the 'change' event listener
mediaQuery.addEventListener('change', handleScreenChange);

// 4. Run the check immediately on page load
handleScreenChange(mediaQuery);