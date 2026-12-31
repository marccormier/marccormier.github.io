const mobileQuery = window.matchMedia("(max-width: 768px)");
function handleScreenChange(e) {
  if (e.matches) {
    alert('You are on a Mobile.');
    window.open('vMobile.html', '_self')
  }
  else {return;}
}
handleScreenChange(mobileQuery);