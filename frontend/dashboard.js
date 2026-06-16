// Configuration
const API_URL = 'http://localhost:3000/api';

// DOM Elements
const userNameSpan = document.getElementById('userName');
const userEmailSpan = document.getElementById('userEmail');
const usersTableBody = document.querySelector('#usersTable tbody');
const noUsersDiv = document.getElementById('noUsers');
const refreshBtn = document.getElementById('refreshBtn');
const logoutBtn = document.getElementById('logoutBtn');
const messageDiv = document.getElementById('message');

// Event Listeners
window.addEventListener('load', () => {
    checkAuth();
    loadUserInfo();
    fetchUsers();
});

refreshBtn.addEventListener('click', fetchUsers);
logoutBtn.addEventListener('click', logout);

/**
 * Check if user is authenticated
 */
function checkAuth() {
    const user = localStorage.getItem('user');
    if (!user) {
        window.location.href = 'index.html';
    }
}

/**
 * Load and display current user info
 */
function loadUserInfo() {
    const user = JSON.parse(localStorage.getItem('user'));
    userNameSpan.textContent = user.name;
    userEmailSpan.textContent = user.email;
}

/**
 * Fetch all users from backend
 */
async function fetchUsers() {
    try {
        const response = await fetch(`${API_URL}/users`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            showMessage(data.message || 'Failed to fetch users', 'error');
            return;
        }
        
        displayUsers(data.users);
        showMessage('Users loaded successfully', 'success');
        
    } catch (error) {
        console.error('Error:', error);
        showMessage('Network error. Please try again.', 'error');
    }
}

/**
 * Display users in table
 */
function displayUsers(users) {
    usersTableBody.innerHTML = '';
    
    if (!users || users.length === 0) {
        noUsersDiv.style.display = 'block';
        document.getElementById('usersTable').style.display = 'none';
        return;
    }
    
    noUsersDiv.style.display = 'none';
    document.getElementById('usersTable').style.display = 'table';
    
    users.forEach(user => {
        const row = document.createElement('tr');
        const createdAt = new Date(user.created_at).toLocaleString();
        
        row.innerHTML = `
            <td>${user.id}</td>
            <td>${escapeHtml(user.name)}</td>
            <td>${escapeHtml(user.email)}</td>
            <td>${createdAt}</td>
        `;
        
        usersTableBody.appendChild(row);
    });
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

/**
 * Display message to user
 */
function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    
    setTimeout(() => {
        messageDiv.className = 'message';
    }, 3000);
}

/**
 * Logout user
 */
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('user');
        window.location.href = 'index.html';
    }
}
