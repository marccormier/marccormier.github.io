document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") {
    navigator.sendBeacon("/log", JSON.stringify({ event: "page_exit" }));
  } else if (document.visibilityState === "visible") {}
});
window.addEventListener("beforeunload", (event) => {
  event.preventDefault();
//  event.returnValue = true; 
      cleanupFunction(event);
});
function cleanupFunction(event) {
  //
  console.log("Au revoir et à la prochaine!");
}