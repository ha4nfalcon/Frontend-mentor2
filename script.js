const form = document.querySelector('form');
const emailInput = document.getElementById('email');
const errorMessage = document.getElementById('email-error');
const mainCard = document.querySelector('main');
const successCard = document.getElementById('success-card');
const emailDisplay = document.getElementById('user-email-display');
const dismissBtn = document.getElementById('dismiss-btn');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener('submit',function(e)
{
    e.preventDefault();

    const userEmail = emailInput.value.trim();

    if (emailRegex.test(userEmail)){
        emailInput.classList.remove('input-error');
        errorMessage.style.display = 'none';

        mainCard.classList.add('hidden');
        successCard.classList.remove('hidden');

        emailDisplay.textContent = userEmail;


    }
    else{
        emailInput.classList.add('input-error');

        errorMessage.textContent = 'valid email required';
        errorMessage.style.display = 'block';

    }
});

dismissBtn.addEventListener('click', function() {
    
    successCard.classList.add('hidden');
    mainCard.classList.remove('hidden');

    
    emailInput.value = '';
});
    
