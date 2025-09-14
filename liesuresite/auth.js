// Authentication System
class AuthSystem {
    constructor() {
        this.users = this.loadUsers();
        this.currentUser = this.getCurrentUser();
        this.initializeAuth();
    }

    // Load users from localStorage
    loadUsers() {
        const stored = localStorage.getItem('aiFutureUsers');
        return stored ? JSON.parse(stored) : [];
    }

    // Save users to localStorage
    saveUsers() {
        localStorage.setItem('aiFutureUsers', JSON.stringify(this.users));
    }

    // Get current logged-in user
    getCurrentUser() {
        const stored = localStorage.getItem('aiFutureCurrentUser');
        return stored ? JSON.parse(stored) : null;
    }

    // Set current user
    setCurrentUser(user) {
        this.currentUser = user;
        if (user) {
            localStorage.setItem('aiFutureCurrentUser', JSON.stringify(user));
        } else {
            localStorage.removeItem('aiFutureCurrentUser');
        }
    }

    // Initialize authentication system
    initializeAuth() {
        this.setupSignupForm();
        this.setupSigninForm();
        this.checkVisitorStatus();
        this.updateUI();
    }

    // Setup signup form
    setupSignupForm() {
        const signupForm = document.getElementById('signupForm');
        if (signupForm) {
            signupForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSignup(e);
            });
        }
    }

    // Setup signin form
    setupSigninForm() {
        const signinForm = document.getElementById('signinForm');
        if (signinForm) {
            signinForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSignin(e);
            });
        }
    }

    // Handle user signup
    async handleSignup(e) {
        const formData = new FormData(e.target);
        const userData = {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            password: formData.get('password'),
            confirmPassword: formData.get('confirmPassword'),
            terms: formData.get('terms')
        };

        // Validation
        const validation = this.validateSignup(userData);
        if (!validation.isValid) {
            this.showNotification(validation.message, 'error');
            return;
        }

        // Check if user already exists
        if (this.userExists(userData.email)) {
            this.showNotification('An account with this email already exists', 'error');
            return;
        }

        // Create new user
        const newUser = {
            id: this.generateUserId(),
            firstName: userData.firstName,
            lastName: userData.lastName,
            email: userData.email,
            password: this.hashPassword(userData.password),
            createdAt: new Date().toISOString(),
            isActive: true
        };

        // Add user to storage
        this.users.push(newUser);
        this.saveUsers();

        // Show success message
        this.showNotification('Account created successfully! Redirecting to home page...', 'success');
        
        // Redirect to home page
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }

    // Handle user signin
    async handleSignin(e) {
        const formData = new FormData(e.target);
        const email = formData.get('email');
        const password = formData.get('password');
        const remember = formData.get('remember');

        // Find user
        const user = this.users.find(u => u.email === email && u.isActive);
        
        if (!user) {
            this.showNotification('Invalid email or password', 'error');
            return;
        }

        // Verify password
        if (!this.verifyPassword(password, user.password)) {
            this.showNotification('Invalid email or password', 'error');
            return;
        }

        // Set current user
        this.setCurrentUser({
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            createdAt: user.createdAt
        });

        // Show success message
        this.showNotification(`Welcome back, ${user.firstName}!`, 'success');
        
        // Redirect to dashboard or home
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }

    // Validate signup data
    validateSignup(userData) {
        if (!userData.firstName || !userData.lastName) {
            return { isValid: false, message: 'Please enter your first and last name' };
        }

        if (!this.isValidEmail(userData.email)) {
            return { isValid: false, message: 'Please enter a valid email address' };
        }

        if (!this.isValidPassword(userData.password)) {
            return { isValid: false, message: 'Password must be at least 8 characters with uppercase, lowercase, and number' };
        }

        if (userData.password !== userData.confirmPassword) {
            return { isValid: false, message: 'Passwords do not match' };
        }

        if (!userData.terms) {
            return { isValid: false, message: 'Please accept the terms and conditions' };
        }

        return { isValid: true };
    }

    // Check if user exists
    userExists(email) {
        return this.users.some(user => user.email === email);
    }

    // Generate unique user ID
    generateUserId() {
        return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    // Hash password (simple hash for demo - use proper hashing in production)
    hashPassword(password) {
        // In production, use bcrypt or similar
        return btoa(password + 'ai_future_salt');
    }

    // Verify password
    verifyPassword(password, hashedPassword) {
        return this.hashPassword(password) === hashedPassword;
    }

    // Validate email format
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Validate password strength
    isValidPassword(password) {
        // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
        return passwordRegex.test(password);
    }

    // Update UI based on authentication status
    updateUI() {
        const navMenu = document.querySelector('.nav-menu');
        if (!navMenu) return;

        // Remove existing auth buttons
        const existingAuthButtons = navMenu.querySelectorAll('.auth-button');
        existingAuthButtons.forEach(btn => btn.remove());

        if (this.currentUser) {
            // User is logged in
            const userButton = document.createElement('li');
            userButton.className = 'nav-item auth-button';
            userButton.innerHTML = `
                <div class="user-dropdown">
                    <button class="nav-link user-button">
                        <i class="fas fa-user"></i>
                        ${this.currentUser.firstName}
                    </button>
                    <div class="dropdown-menu">
                        <a href="#" class="dropdown-item">Profile</a>
                        <a href="#" class="dropdown-item">Settings</a>
                        <hr class="dropdown-divider">
                        <a href="#" class="dropdown-item" id="logoutBtn">Sign Out</a>
                    </div>
                </div>
            `;
            navMenu.appendChild(userButton);

            // Add logout functionality
            const logoutBtn = document.getElementById('logoutBtn');
            if (logoutBtn) {
                logoutBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.logout();
                });
            }
        } else {
            // User is not logged in
            const signinButton = document.createElement('li');
            signinButton.className = 'nav-item auth-button';
            signinButton.innerHTML = '<a href="signin.html" class="nav-link sign-in-btn">Sign In</a>';
            navMenu.appendChild(signinButton);

            const signupButton = document.createElement('li');
            signupButton.className = 'nav-item auth-button';
            signupButton.innerHTML = '<a href="signup.html" class="nav-link sign-up-btn">Sign Up</a>';
            navMenu.appendChild(signupButton);
        }
    }

    // Logout user
    logout() {
        this.setCurrentUser(null);
        this.showNotification('You have been signed out', 'info');
        this.updateUI();
        
        // Redirect to home page
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }

    // Check visitor status and redirect if needed
    checkVisitorStatus() {
        // Skip redirect on signin and signup pages
        const currentPage = window.location.pathname;
        if (currentPage.includes('signin.html') || currentPage.includes('signup.html')) {
            return;
        }

        // Check if user has visited before
        const hasVisited = localStorage.getItem('aiFutureHasVisited');
        const isLoggedIn = this.isAuthenticated();

        // If user hasn't visited before and is not logged in, redirect to signin
        if (!hasVisited && !isLoggedIn) {
            // Mark as visited
            localStorage.setItem('aiFutureHasVisited', 'true');
            
            // Show welcome message and redirect
            this.showNotification('Welcome to AI Future! Please sign in to continue.', 'info');
            
            setTimeout(() => {
                window.location.href = 'signin.html';
            }, 2000);
        }
    }

    // Check if user is authenticated
    isAuthenticated() {
        return this.currentUser !== null;
    }

    // Get current user info
    getCurrentUserInfo() {
        return this.currentUser;
    }

    // Reset visitor status (for testing)
    resetVisitorStatus() {
        localStorage.removeItem('aiFutureHasVisited');
        this.showNotification('Visitor status reset. You will be redirected to sign-in on next visit.', 'info');
    }

    // Show notification
    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#ff006e' : type === 'success' ? '#00d4ff' : '#8338ec'};
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 400px;
            font-family: 'Exo 2', sans-serif;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }
}

// Initialize authentication system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.authSystem = new AuthSystem();
    console.log('Authentication system initialized!');
});
