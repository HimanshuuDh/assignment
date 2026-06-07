/* ============================================================
   javascript.js  –  Web Development Skills Page Script
   ITC293 Assessment 4  |  Author: Himanshu Sharma
   ============================================================ */

/* ---- Open the newsletter signup form in a new tab ---- */
function openNewsletterForm() {
    /* Open newsletter.html in a new browser tab/window */
    window.open('pages/newsletter.html', '_blank');
}

/* ---- Animate skill bars on scroll ---- */
document.addEventListener('DOMContentLoaded', function () {

    /* Select all skill bar fill elements */
    var bars = document.querySelectorAll('.skill-bar-fill');

    /* IntersectionObserver fires when element enters the viewport */
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                /* Apply the width stored in the data-width attribute */
                var bar = entry.target;
                bar.style.width = bar.getAttribute('data-width');
                /* Stop observing once animated */
                observer.unobserve(bar);
            }
        });
    }, { threshold: 0.2 });

    /* Start observing each bar */
    bars.forEach(function (bar) {
        /* Initially set width to 0 so the animation starts from zero */
        bar.style.width = '0%';
        bar.style.transition = 'width 1s ease';
        observer.observe(bar);
    });

    /* ---- Back-to-top button ---- */
    var topBtn = document.getElementById('backToTop');
    if (topBtn) {
        window.addEventListener('scroll', function () {
            /* Show button only after scrolling 300px */
            topBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
        });
        topBtn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

});
