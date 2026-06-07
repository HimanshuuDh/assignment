/* ============================================================
   nav.js - Mobile navigation toggle
   ITC293 Assessment 4  |  Author: Himanshu Sharma
   ============================================================ */

/* Wait for DOM to be fully loaded before attaching events */
document.addEventListener('DOMContentLoaded', function () {

    /* Select the hamburger toggle button */
    var toggle = document.getElementById('navToggle');

    /* Select the nav links container */
    var links = document.getElementById('navLinks');

    /* Only add listener if elements exist on this page */
    if (toggle && links) {
        toggle.addEventListener('click', function () {
            /* Toggle the 'open' class to show/hide mobile menu */
            links.classList.toggle('open');
        });
    }

    /* Highlight the active page link based on current filename */
    var currentPage = window.location.pathname.split('/').pop();
    var navAnchors = document.querySelectorAll('nav .nav-links a');

    navAnchors.forEach(function (anchor) {
        var href = anchor.getAttribute('href').split('/').pop();
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            anchor.classList.add('active');
        }
    });

});
