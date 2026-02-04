// ================================
// School LMS - Moodle Style JavaScript
// ================================

let currentUser = 'admin';
let currentRole = 'admin';

// Demo Users
const demoUsers = {
    admin: { name: 'Admin User', role: 'admin', avatar: 'AD' },
    teacher: { name: 'Ms. Tanya Cruz', role: 'teacher', avatar: 'TC' },
    student: { name: 'John Doe', role: 'student', avatar: 'JD' }
};

// Set demo user credentials
function setDemoUser(username, role) {
    document.getElementById('username').value = username;
    currentUser = username;

    // Visual feedback
    document.querySelectorAll('.demo-btn').forEach(btn => {
        btn.style.borderColor = '';
        btn.style.color = '';
    });
    event.target.closest('.demo-btn').style.borderColor = '#f98012';
    event.target.closest('.demo-btn').style.color = '#f98012';
}

// Handle login
function handleLogin(event) {
    event.preventDefault();

    const username = document.getElementById('username').value.toLowerCase();
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    // Show loading
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
    submitBtn.disabled = true;

    setTimeout(() => {
        // Get user info
        const user = demoUsers[username] || demoUsers['admin'];
        currentUser = username;
        currentRole = user.role;

        // Update UI with user info
        document.getElementById('user-avatar').textContent = user.avatar;
        document.getElementById('user-name-display').textContent = user.name;

        // Set role class on body
        document.body.className = 'role-' + user.role;

        // Show dashboard
        showPage('dashboard');

        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        // Show notification
        showToast('Welcome, ' + user.name + '!', 'success');

    }, 800);
}

// Toggle password visibility
function togglePassword(icon) {
    const input = icon.previousElementSibling;
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Show page
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
    window.scrollTo(0, 0);
}

// Go to dashboard
function goToDashboard() {
    showSection('home');
}

// Show section
function showSection(sectionId) {
    // Update nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    if (event && event.target) {
        const navItem = event.target.closest('.nav-item');
        if (navItem) navItem.classList.add('active');
    }

    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });

    // Show target section
    const targetSection = document.getElementById('section-' + sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    } else {
        document.getElementById('section-home').classList.add('active');
    }

    // Close sidebar on mobile
    if (window.innerWidth <= 768) {
        document.getElementById('sidebar').classList.remove('open');
    }
}

// Toggle sidebar
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('open');
    sidebar.classList.toggle('collapsed');
}

// Toggle user menu
function toggleUserMenu() {
    const dropdown = document.getElementById('user-dropdown');
    dropdown.classList.toggle('show');
}

// Close dropdown when clicking outside
document.addEventListener('click', function (e) {
    if (!e.target.closest('.user-menu')) {
        const dropdown = document.getElementById('user-dropdown');
        if (dropdown) dropdown.classList.remove('show');
    }
});

// Logout
function logout() {
    showPage('login-page');
    document.body.className = '';
    showToast('You have been logged out', 'info');
}

// Show toast notification
function showToast(message, type = 'success') {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-notification ' + type;

    const icon = type === 'success' ? 'check-circle' : 'info-circle';
    toast.innerHTML = `<i class="fas fa-${icon}"></i><span>${message}</span>`;

    toast.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        background: ${type === 'success' ? '#5cb85c' : '#5bc0de'};
        color: white;
        padding: 14px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 14px;
        font-weight: 500;
        z-index: 9999;
        animation: slideInRight 0.3s ease, slideOutRight 0.3s ease 2.7s forwards;
    `;

    document.body.appendChild(toast);

    setTimeout(() => toast.remove(), 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Attendance functions
function loadAttendance() {
    showToast('Attendance loaded successfully', 'success');
}

function markAllPresent() {
    document.querySelectorAll('.status-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelectorAll('.status-btn.present').forEach(btn => {
        btn.classList.add('active');
    });
    document.querySelectorAll('tr.absent-row').forEach(row => {
        row.classList.remove('absent-row');
    });
    showToast('All students marked as present', 'success');
}

function saveAttendance() {
    showToast('Attendance saved successfully', 'success');
}

function sendSMSToAbsent() {
    showToast('SMS sent to 3 absent students\' parents', 'success');
}

function exportAttendance() {
    showToast('Attendance report downloaded', 'success');
}

// Initialize attendance status buttons
document.addEventListener('DOMContentLoaded', function () {
    // Attendance toggle buttons
    document.querySelectorAll('.attendance-status').forEach(container => {
        container.querySelectorAll('.status-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                container.querySelectorAll('.status-btn').forEach(b => {
                    b.classList.remove('active');
                });
                this.classList.add('active');

                // Update row styling
                const row = this.closest('tr');
                if (this.classList.contains('absent')) {
                    row.classList.add('absent-row');
                } else {
                    row.classList.remove('absent-row');
                }
            });
        });
    });

    // Course card hover effects
    document.querySelectorAll('.course-card, .admin-card').forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-4px)';
        });
        card.addEventListener('mouseleave', function () {
            this.style.transform = '';
        });
    });

    // Tab buttons
    document.querySelectorAll('.tab-btn').forEach(tab => {
        tab.addEventListener('click', function () {
            this.parentElement.querySelectorAll('.tab-btn').forEach(t => {
                t.classList.remove('active');
            });
            this.classList.add('active');
        });
    });
});

// Mobile sidebar toggle
document.addEventListener('click', function (e) {
    const sidebar = document.getElementById('sidebar');
    if (sidebar && window.innerWidth <= 768) {
        if (!e.target.closest('.moodle-sidebar') && !e.target.closest('.sidebar-toggle')) {
            sidebar.classList.remove('open');
        }
    }
});

console.log('School LMS Demo loaded successfully!');
