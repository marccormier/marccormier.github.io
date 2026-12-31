window.addEventListener("load", forceHardRefresh);
function forceHardRefresh() {
 if ((localStorage.getItem("lastModify")) !== document.lastModified) {
  localStorage.setItem('lastModify', document.lastModified);
  sessionStorage.setItem('pageRefreshed', 'true');
  alert("Try performing Hard Refresh.");
  const url = new window.URL(window.location.href);
  url.searchParams.set("refresh", Date.now());
  window.location.replace(url.toString());
 }
}
console.log("document lastModified : "+localStorage.getItem("lastModify"));
// cleanupFunction();


/*
const url = new URL(window.location.href);
Uncaught TypeError: URL is not a constructor
*/