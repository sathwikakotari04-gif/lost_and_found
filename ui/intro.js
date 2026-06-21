// Example JavaScript for button clicks - you can add your own logic
document.querySelector('.report-btn').addEventListener('click', () => {
    alert('Redirecting to Report Lost Item form...');
});

document.querySelector('.browse-link').addEventListener('click', (e) => {
    e.preventDefault();
    alert('Redirecting to Browse Found Items...');
});