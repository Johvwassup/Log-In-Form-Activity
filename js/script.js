
// INITIALIZE LUCIDE ICONS
lucide.createIcons();

const form = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const userRow = document.getElementById('userRow');
const passRow = document.getElementById('passRow');
const eyeIcon = document.getElementById('eyeIcon');
const modal = document.getElementById('feedbackModal');
const feedbackText = document.getElementById('feedbackText');

// TOGGLE PASSWORD VISIBILITY
document.addEventListener('click', (e) => {
    // Check if the clicked element is our eye icon
    const toggleBtn = e.target.closest('#eyeIcon');
    
    if (toggleBtn) {
        // DETERMINES NEW TYPE
        const isPassword = passwordInput.getAttribute('type') === 'password';
        const newType = isPassword ? 'text' : 'password';
        
        // UPDATE INPUT TYPE
        passwordInput.setAttribute('type', newType);
        
        // UPDATE DATA ATTRIBUTE FOR LUCIDE
        const iconName = isPassword ? 'eye-off' : 'eye';
        toggleBtn.setAttribute('data-lucide', iconName);
        
        // RE-RENDER ICON
        lucide.createIcons();
    }
});

// VALIDATION
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isUsernameValid = false;
    let isPasswordValid = false;

    // USERNAME CHECKING
    if (usernameInput.value.trim().length === 0) {
        userRow.classList.add('error');
    } else {
        userRow.classList.remove('error');
        isUsernameValid = true;
    }

    // PASSWORD CHECKING
    if (passwordInput.value.length < 6) {
        passRow.classList.add('error');
    } else {
        passRow.classList.remove('error');
        isPasswordValid = true;
    }

    // SUCCESS FEEDBACK
    if (isUsernameValid && isPasswordValid) {
        showToast("Welcome back! Login successful.", "success");
        form.reset();
    }
});

function showToast(message, type) {
    feedbackText.innerText = message;
    modal.classList.add('show', type);
    
    setTimeout(() => {
        modal.classList.remove('show');
    }, 3000);
}

// CLEARING ERROR MESSAGE
usernameInput.addEventListener('input', () => {
    if (usernameInput.value.trim().length > 0) userRow.classList.remove('error');
});
passwordInput.addEventListener('input', () => {
    if (passwordInput.value.length >= 6) passRow.classList.remove('error');
});

