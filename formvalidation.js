/* ============================================================
   formvalidation.js  –  Newsletter Form Validation
   NexaCore Corporation Newsletter
   ITC293 Assessment 4  |  Author: Himanshu Sharma
   ============================================================ */

/* ---- Onload alert: displayed when the signup page loads ---- */
window.onload = function () {
    /* Show welcome alert as required by the assignment spec */
    alert('Welcome to the NexaCore Corporation Ltd. - Newsletter Signup');
};

/* ---- Form submission validation function ---- */
function validateForm() {

    /* Retrieve field values and trim whitespace */
    var firstName = document.getElementById('firstName').value.trim();
    var lastName  = document.getElementById('lastName').value.trim();

    /* Remove any existing error highlights */
    document.getElementById('firstName').classList.remove('error');
    document.getElementById('lastName').classList.remove('error');

    /* Check if First Name is empty */
    if (firstName === '') {
        alert('First Name is required. Please enter your first name.');
        document.getElementById('firstName').classList.add('error');
        document.getElementById('firstName').focus();
        /* Returning false prevents the form from submitting to the server */
        return false;
    }

    /* Check if Last Name is empty */
    if (lastName === '') {
        alert('Last Name is required. Please enter your last name.');
        document.getElementById('lastName').classList.add('error');
        document.getElementById('lastName').focus();
        /* Returning false prevents the form from submitting to the server */
        return false;
    }

    /* Both fields are valid - inform user of successful submission */
    alert('Thank you, ' + firstName + ' ' + lastName + '! You have successfully signed up for the NexaCore Newsletter.');

    /* Returning true allows the form to submit to the server */
    return true;
}
