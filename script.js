console.log("Dark Mode Portfolio Loaded");
window.addEventListener('scroll', () => {
  document.querySelectorAll('section').forEach(sec => {
    const rect = sec.getBoundingClientRect();
    if(rect.top < window.innerHeight - 50) sec.classList.add('visible');
  });
});
