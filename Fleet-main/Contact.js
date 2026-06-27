// Add 100 bus numbers dynamically
const busNoSelect = document.getElementById('busNo');
for (let i = 1; i <= 100; i++) {
  const option = document.createElement('option');
  option.value = i;
  option.textContent = `Bus ${i}`;
  busNoSelect.appendChild(option);
}

// Star Rating Logic
const stars = document.querySelectorAll('.star');
stars.forEach(star => {
  star.addEventListener('click', () => {
    const value = star.getAttribute('data-value');
    stars.forEach(s => s.classList.remove('active'));
    for (let i = 0; i < value; i++) {
      stars[i].classList.add('active');
    }
  });
});

// Dark/Light Mode Toggle
const modeToggle = document.getElementById('modeToggle');
modeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});

// Form Submission
document.getElementById('feedbackForm').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Feedback submitted successfully!');
  // Clear form
  e.target.reset();
  stars.forEach(star => star.classList.remove('active'));
});