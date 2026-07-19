const moviesInput = document.getElementById('movies-input');
const drawBtn = document.getElementById('draw');
const result = document.getElementById('result');
const resultTitle = document.getElementById('result-title');

drawBtn.addEventListener('click', () => {
  const movies = moviesInput.value.split('\n').map(m => m.trim()).filter(Boolean);
  if (movies.length === 0) return;

  result.classList.remove('hidden');
  let counter = 0;
  const spins = 15;
  const interval = setInterval(() => {
    const random = movies[Math.floor(Math.random() * movies.length)];
    resultTitle.textContent = random;
    counter++;
    if (counter >= spins) {
      clearInterval(interval);
      resultTitle.textContent = movies[Math.floor(Math.random() * movies.length)];
    }
  }, 80);
});
