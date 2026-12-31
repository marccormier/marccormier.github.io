const displayCoords = document.getElementById('cursorCoords');
  document.addEventListener('mousemove', (event) => {
    const x = event.clientX;
    const y = event.clientY;
    displayCoords.textContent = `X: ${x}, Y: ${y}`;
    saveTrace(displayCoords.innerHTML);
});
document.addEventListener('click', (event) => {
  displayCoords.innerHTML+=",&nbspZ:&nbsp"+event;
  saveToSession("mouseTrace", event)
});
function saveToSession(key, data) {
  try {
// Extract plain values from the DOM event
const eventInfo = {
  type: data.type,       // e.g., "mousemove" or "click"
  x: data.clientX,
  y: data.clientY,
  target: data.target?.tagName,
  text: data.target?.innerHTML,
  time: Date.now()
};

let trace = JSON.parse(sessionStorage.getItem("mouseTrace")) || [];

// Push the plain object directly
trace.push(eventInfo);

if (trace.length > 500) {
  trace = trace.slice(-500);
}

sessionStorage.setItem("mouseTrace", JSON.stringify(trace));
console.log(JSON.parse(sessionStorage.getItem("mouseTrace")));


  } catch (error) {
    if (error.name === 'QuotaExceededError') {
      console.warn(`Storage limit reached for "${key}". Consider trimming old data.`);
      // Optional: remove old items or keep only the latest entries
    } else {
      console.error('Failed to save to sessionStorage:', error);
    }
  }
}
function saveTrace(e) {
  let trace = JSON.parse(sessionStorage.getItem("mouseTrace")) || [];
  trace.push(e);
  // Keep only the last 500 entries before saving
if (trace.length > 500) {trace = trace.slice(-500);}
sessionStorage.setItem("mouseTrace", JSON.stringify(trace));
}