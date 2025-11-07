// Simple animation on load
window.addEventListener('load', () => {
  document.body.style.opacity = 0;
  setTimeout(() => {
    document.body.style.transition = 'opacity 1.5s';
    document.body.style.opacity = 1;
  }, 100);
});

// Interactive hover alert on skills
const skills = document.querySelectorAll('.skills-grid span');
skills.forEach(skill => {
  skill.addEventListener('click', () => {
    alert(`You clicked on skill: ${skill.textContent}`);
  });
});
