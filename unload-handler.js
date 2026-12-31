document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") {
    const payload = JSON.stringify({ event: "page_exit", time: Date.now() });
    // Wrap in a Blob to send with an application/json Content-Type
    const blob = new Blob([payload], { type: "application/json" });
    navigator.sendBeacon("/log", blob);
  } else if (document.visibilityState === "visible") {}
});
window.addEventListener("beforeunload", (event) => {
  event.preventDefault()
    // Cleanup and Analytics logic
  cleanupFunction()
 // Required for legacy browser support (such as older versions of Chrome/Edge)
 // event.returnValue = "";
/* */
//  const isQueued = navigator.sendBeacon(url, data);
});
function cleanupFunction() {
  console.log("Au revoir et à la prochaine!");
  sessionStorage.clear();
}