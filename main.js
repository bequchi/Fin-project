window.addEventListener('scroll', () => {
    const header = document.getElementById('main-header');
    const scrollTopBtn = document.getElementById('scrollTop');
    header.classList.toggle('scrolled', window.scrollY > 50);
    scrollTopBtn.style.display = window.scrollY > 400 ? 'block' : 'none';
});

document.getElementById('scrollTop').onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

document.getElementById('authForm').onsubmit = (e) => {
    e.preventDefault();
    alert('ავტორიზაცია წარმატებულია!');
};