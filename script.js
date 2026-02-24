// Core State & Logic for Multi-Page App
let state = {
    students: JSON.parse(localStorage.getItem('qsms_v2_students')) || [
        { id: 1, name: 'Ahmad Abdullah', dob: '2015-05-12', level: 'Level 1', parent: 'Abdullah Omar', phone: '0501234567', address: 'Mecca' },
        { id: 2, name: 'Fatima Zahra', dob: '2016-08-20', level: 'Level 2', parent: 'Ali Hassan', phone: '0507654321', address: 'Medina' }
    ],
    teachers: JSON.parse(localStorage.getItem('qsms_v2_teachers')) || [
        { id: 1, name: 'Sheikh Ibrahim', username: 'teacher', password: 'teacher', assignedClass: 'Level 1', phone: '0551122334', date: '2023-01-10', status: 'Active' }
    ],
    attendance: JSON.parse(localStorage.getItem('qsms_v2_attendance')) || {},
    payments: JSON.parse(localStorage.getItem('qsms_v2_payments')) || [
        { studentId: 1, month: 'February', status: 'Paid', amount: 200 },
        { studentId: 2, month: 'February', status: 'Pending', amount: 200 }
    ],
    currentRole: localStorage.getItem('qsms_v2_role') || null,
    currentUser: JSON.parse(localStorage.getItem('qsms_v2_user')) || null,
    isLoggedIn: localStorage.getItem('qsms_v2_isLoggedIn') === 'true'
};

// Global App Utilities
const checkAuth = () => {
    const path = window.location.pathname;
    const isLoginPage = path.endsWith('index.html') || path.endsWith('/') || path === '';

    // Safety check: if path ends with directory name without slash, it might be index too
    // But endsWith('/') is usually enough for local dev

    if (!state.isLoggedIn && !isLoginPage) {
        window.location.href = 'index.html';
    } else if (state.isLoggedIn && isLoginPage) {
        window.location.href = 'dashboard.html';
    }
};

const setupUI = () => {
    // Menu toggle for mobile
    const menuBtn = document.getElementById('menuToggle');
    const closeBtn = document.getElementById('closeSidebar');
    const sidebar = document.getElementById('sidebar');

    if (menuBtn) menuBtn.onclick = () => sidebar.classList.add('active');
    if (closeBtn) closeBtn.onclick = () => sidebar.classList.remove('active');

    // Role-based UI visibility
    const isAdmin = state.currentRole === 'admin';
    document.querySelectorAll('.admin-only').forEach(el => {
        el.style.display = isAdmin ? '' : 'none';
    });

    if (document.getElementById('currentRoleDisplay')) {
        document.getElementById('currentRoleDisplay').innerText = isAdmin ? 'Admin' : 'Teacher';
    }
    if (document.getElementById('userNameDisp')) {
        const name = isAdmin ? 'Administrator' : (state.currentUser ? state.currentUser.name : 'Teacher');
        const className = state.currentUser && state.currentUser.assignedClass ? ` (${state.currentUser.assignedClass})` : '';
        document.getElementById('userNameDisp').innerText = name + className;
    }

    // Logout logic
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.onclick = () => {
            localStorage.removeItem('qsms_v2_isLoggedIn');
            localStorage.removeItem('qsms_v2_role');
            localStorage.removeItem('qsms_v2_user');
            window.location.href = 'index.html';
        };
    }
};

// Auto-run on every page load
checkAuth();
setupUI();
