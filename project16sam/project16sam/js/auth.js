// auth.js - Handles authentication and session management

class Auth {
    constructor() {
        this.sessionKey = 'current_user_session';
    }

    login(email, password) {
        const user = db.getUserByEmail(email);

        if (user && user.password === password) {
            if (user.status === 'pending') {
                return { success: false, message: 'Your account is pending admin approval.' };
            }
            if (user.status === 'rejected' || user.status === 'removed') {
                return { success: false, message: 'Your account access has been revoked.' };
            }

            // Create a session (store user info minus password)
            const sessionUser = { id: user.id, name: user.name, email: user.email, role: user.role };
            localStorage.setItem(this.sessionKey, JSON.stringify(sessionUser));
            return { success: true, user: sessionUser };
        }

        return { success: false, message: 'Invalid email or password.' };
    }

    register(name, email, password, role) {
        // Validate role (customers register freely, staff usually needs admin creation, but we'll allow registering as pending staff)
        const validRoles = ['customer', 'staff', 'entrepreneur'];
        if (!validRoles.includes(role)) {
            return { success: false, message: 'Invalid role selected.' };
        }

        const existingUser = db.getUserByEmail(email);
        if (existingUser) {
            return { success: false, message: 'Email is already registered.' };
        }

        // Customers are active immediately. Staff/Entrepreneurs are pending until admin approves.
        const status = role === 'customer' ? 'active' : 'pending';

        const newUser = {
            name,
            email,
            password,
            role,
            status
        };

        db.addUser(newUser);
        return {
            success: true,
            message: status === 'active' ? 'Registration successful.' : 'Registration submitted. Pending admin approval.'
        };
    }

    logout() {
        localStorage.removeItem(this.sessionKey);
        window.location.href = '/index.html';
    }

    getCurrentUser() {
        const session = localStorage.getItem(this.sessionKey);
        return session ? JSON.parse(session) : null;
    }

    isAuthenticated() {
        return this.getCurrentUser() !== null;
    }

    requireAuth() {
        if (!this.isAuthenticated()) {
            window.location.href = '/pages/login.html';
        }
    }

    requireRole(roles) {
        this.requireAuth();
        const user = this.getCurrentUser();
        if (user && !roles.includes(user.role)) {
            // Unouthorized, redirect to home
            window.location.href = '/index.html';
        }
    }
}

const auth = new Auth();
