// Animate skill progress bars when the page loads
window.addEventListener("load", () => {
  const progressBars = document.querySelectorAll(".progress");
  progressBars.forEach(bar => {
    const width = bar.getAttribute("data-progress");
    bar.style.width = width + "%";
  });
});
