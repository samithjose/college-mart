// app.js - Contains common UI functions like rendering the navbar and footer

function renderNavbar() {
    const navbarPlaceholder = document.getElementById('navbar-placeholder');
    if (!navbarPlaceholder) return;

    const currentUser = auth.getCurrentUser();
    let userLinks = '';

    if (currentUser) {
        // Different dashboards based on role
        let dashboardLink = '';
        if (currentUser.role === 'admin') {
            dashboardLink = '<a class="nav-link" href="/pages/admin/dashboard.html">Admin Dashboard</a>';
        } else if (currentUser.role === 'staff' || currentUser.role === 'entrepreneur') {
            dashboardLink = '<a class="nav-link" href="/pages/staff/dashboard.html">Seller Dashboard</a>';
        } else {
            dashboardLink = '<a class="nav-link" href="/pages/customer/dashboard.html">My Dashboard</a>';
        }

        userLinks = `
            ${dashboardLink}
            <li class="nav-item">
                <a class="nav-link" href="#" onclick="auth.logout()">Logout (${currentUser.name})</a>
            </li>
        `;
    } else {
        userLinks = `
            <li class="nav-item">
                <a class="nav-link" href="/pages/login.html">Login</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="/pages/register.html">Register</a>
            </li>
        `;
    }

    const navbarHtml = `
    <nav class="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
        <div class="container">
            <a class="navbar-brand" href="/index.html"><i class="fas fa-graduation-cap me-2"></i>College Mart</a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav ms-auto align-items-center">
                    <li class="nav-item">
                        <a class="nav-link" href="/index.html">Home</a>
                    </li>
                    <li class="nav-item me-3 cart-icon-wrapper">
                        <a class="nav-link" href="/pages/customer/cart.html">
                            <i class="fas fa-shopping-cart fa-lg"></i>
                            <span class="badge bg-danger rounded-pill cart-badge" id="nav-cart-count">0</span>
                        </a>
                    </li>
                    ${userLinks}
                </ul>
            </div>
        </div>
    </nav>
    `;

    navbarPlaceholder.innerHTML = navbarHtml;
    updateCartCount();
}

function renderFooter() {
    const footerPlaceholder = document.getElementById('footer-placeholder');
    if (!footerPlaceholder) return;

    const footerHtml = `
    <footer class="mt-auto py-3 bg-dark text-white-50">
        <div class="container text-center">
            <small>&copy; ${new Date().getFullYear()} College Mart Ecosystem. All rights reserved.</small>
        </div>
    </footer>
    `;
    footerPlaceholder.innerHTML = footerHtml;
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const countElement = document.getElementById('nav-cart-count');
    if (countElement) {
        countElement.textContent = cart.reduce((total, item) => total + item.quantity, 0);
    }
}

// Load common elements on DOMContentLoaded if placeholders exist
document.addEventListener('DOMContentLoaded', () => {
    // If we're not in the root directory (e.g. inside pages/), adjust paths
    const inPagesDir = window.location.pathname.includes('/pages/');
    const basePath = inPagesDir ? '..' : '.';

    // Quick hack for paths in the navbar based on depth, wait to do this properly or just use absolute paths starting with /
    // For now we'll assume a local server serving from the root, or use simple relative paths.
    // The rendered navbar above uses absolute paths `/pages/...`, which works well if served from root.

    renderNavbar();
    renderFooter();
});
