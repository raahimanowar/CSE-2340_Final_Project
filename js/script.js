document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio Loaded Successfully');

    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');

    const scriptURL = 'https://script.google.com/macros/s/AKfycbwRLp0GKO65CKReHUE02rPKrgqVPRQ3AQV_NvJ3vIrIvDycttISkWrMDRO6nSWDZDRH/exec';

    if (contactForm) {
        contactForm.addEventListener('submit', e => {
            e.preventDefault();

            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>';
            formStatus.textContent = '';
            formStatus.className = 'form-status';

            fetch(scriptURL, { method: 'POST', body: new FormData(contactForm) })
                .then(response => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>';
                    formStatus.textContent = 'Message sent successfully!';
                    formStatus.classList.add('success');
                    contactForm.reset();
                })
                .catch(error => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>';
                    formStatus.textContent = 'Error! Something went wrong.';
                    formStatus.classList.add('error');
                    console.error('Error!', error.message);
                });
        });
    }

    const resumeBtn = document.querySelector('.btn-resume');
    if (resumeBtn) {
        resumeBtn.addEventListener('click', () => {
            console.log('Resume accessed');
        });
    }
});
