const mobileBtn = document.querySelector('.btn-mobile');
const navLinks = document.getElementById('nav-links');
const icon = document.querySelector('.btn-mobile i');

mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('show'); // Toggle the 'show' class on nav links
    icon.classList.toggle('fa-times'); // Toggle the icon class
    icon.classList.toggle('fa-bars');
})

window.addEventListener('scroll', () => {
    const header = document.getElementById('header');

    