// Select the custom cursor element
const cursorCircle = document.querySelector('.cursor-circle');

// Add an event listener to the whole window to track mouse movement
window.addEventListener('mousemove', (event) => {
    // Update the circle's top and left position to match the mouse coordinates
    cursorCircle.style.top = `${event.clientY}px`;
    cursorCircle.style.left = `${event.clientX}px`;
});
