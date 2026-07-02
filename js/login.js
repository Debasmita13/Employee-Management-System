document.addEventListener('DOMContentLoaded', () => {
    // Check if user is already logged in
    if (sessionStorage.getItem('ems_logged_in') === 'true' || localStorage.getItem('ems_remember_me') === 'true') {
        window.location.href = 'dashboard.html';
        return;
    }

    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const togglePasswordBtn = document.getElementById('togglePassword');
    const rememberMeCheckbox = document.getElementById('rememberMe');
    const toastContainer = document.getElementById('toastContainer');

    // Toast Notification Helper
    function showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        let iconClass = 'fa-info-circle';
        if (type === 'success') iconClass = 'fa-check-circle';
        if (type === 'error') iconClass = 'fa-exclamation-circle';
        if (type === 'warning') iconClass = 'fa-exclamation-triangle';

        toast.innerHTML = `
            <i class="fa-solid ${iconClass}"></i>
            <span>${message}</span>
        `;
        
        toastContainer.appendChild(toast);
        
        // Trigger reflow for slide animation
        setTimeout(() => {
            toast.classList.add('active');
        }, 10);

        // Remove toast after 3 seconds
        setTimeout(() => {
            toast.classList.remove('active');
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3000);
    }

    // Toggle Password Visibility
    togglePasswordBtn.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        const icon = togglePasswordBtn.querySelector('i');
        if (type === 'text') {
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    });

    // Handle Login Submit
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const username = usernameInput.value.trim();
        const password = passwordInput.value;

        // Basic validation
        if (!username || !password) {
            showToast('Please fill in all fields', 'warning');
            return;
        }

        // Credentials validation
        if (username === 'admin' && password === 'admin123') {
            showToast('Login successful! Redirecting...', 'success');
            
            // Set session/local storage
            sessionStorage.setItem('ems_logged_in', 'true');
            sessionStorage.setItem('ems_username', 'admin');
            
            if (rememberMeCheckbox.checked) {
                localStorage.setItem('ems_remember_me', 'true');
                localStorage.setItem('ems_username', 'admin');
            } else {
                localStorage.removeItem('ems_remember_me');
            }

            // Redirect after 1 second for positive UX feedback
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        } else {
            showToast('Invalid username or password', 'error');
            passwordInput.value = '';
            passwordInput.focus();
        }
    });
});
