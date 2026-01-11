/**
 * MedGuide Dashboard - Main JavaScript
 * Version: 1.0
 */

// ==================== Document Ready ====================
document.addEventListener('DOMContentLoaded', function () {
    console.log('MedGuide Dashboard Loaded');

    // Initialize all components
    initSidebar();
    initTables();
    initFilters();
    initButtons();
});

// ==================== Sidebar Navigation ====================
function initSidebar() {
    const navLinks = document.querySelectorAll('.sidebar .nav-link');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ==================== Table Interactions ====================
function initTables() {
    // Add hover effects to table rows
    const tableRows = document.querySelectorAll('.table tbody tr');

    tableRows.forEach(row => {
        row.addEventListener('mouseenter', function () {
            this.style.cursor = 'pointer';
        });
    });

    // Handle action buttons
    const editButtons = document.querySelectorAll('.action-btn .bi-pencil');
    const deleteButtons = document.querySelectorAll('.action-btn .bi-trash');

    editButtons.forEach(btn => {
        btn.closest('button').addEventListener('click', function (e) {
            e.stopPropagation();
            const row = this.closest('tr');
            const name = row.querySelector('td:nth-child(3)')?.textContent || 'العنصر';
            showNotification(`تعديل: ${name}`, 'info');
        });
    });

    deleteButtons.forEach(btn => {
        btn.closest('button').addEventListener('click', function (e) {
            e.stopPropagation();
            const row = this.closest('tr');
            const name = row.querySelector('td:nth-child(3)')?.textContent || 'العنصر';

            if (confirm(`هل أنت متأكد من حذف: ${name}؟`)) {
                showNotification(`تم حذف: ${name}`, 'success');
                // In real app, this would call API
                setTimeout(() => {
                    row.style.opacity = '0';
                    setTimeout(() => row.remove(), 300);
                }, 500);
            }
        });
    });
}

// ==================== Filter Functionality ====================
function initFilters() {
    const searchInput = document.querySelector('.filter-bar input[type="text"]');
    const filterSelects = document.querySelectorAll('.filter-bar select');
    const filterButtons = document.querySelectorAll('.filter-bar .btn-group button');

    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', function () {
            const searchTerm = this.value.toLowerCase();
            filterTable(searchTerm);
        });
    }

    // Filter dropdowns
    filterSelects.forEach(select => {
        select.addEventListener('change', function () {
            const filterValue = this.value;
            console.log('Filter changed:', filterValue);
            // In real app, this would filter the table
        });
    });

    // Status filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const status = this.textContent.trim();
            console.log('Status filter:', status);
            // In real app, this would filter by status
        });
    });
}

// ==================== Button Actions ====================
function initButtons() {
    // Add buttons
    const addButtons = document.querySelectorAll('.btn-primary-custom');

    addButtons.forEach(btn => {
        if (btn.textContent.includes('إضافة')) {
            btn.addEventListener('click', function () {
                const type = this.textContent.includes('عميل') ? 'عميل' :
                    this.textContent.includes('مندوب') ? 'مندوب' : 'معاملة';
                showNotification(`فتح نموذج إضافة ${type}`, 'info');
            });
        }
    });

    // View details buttons
    const viewButtons = document.querySelectorAll('.bi-eye');

    viewButtons.forEach(btn => {
        btn.closest('button').addEventListener('click', function (e) {
            e.stopPropagation();
            showNotification('عرض التفاصيل', 'info');
        });
    });
}

// ==================== Helper Functions ====================

/**
 * Filter table rows based on search term
 */
function filterTable(searchTerm) {
    const tableRows = document.querySelectorAll('.table tbody tr');

    tableRows.forEach(row => {
        const text = row.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

/**
 * Show notification (simple alert for demo)
 */
function showNotification(message, type = 'info') {
    // In production, this would use a toast library
    console.log(`[${type.toUpperCase()}] ${message}`);

    // Create simple toast
    const toast = document.createElement('div');
    toast.className = `alert alert-${type === 'info' ? 'primary' : type} position-fixed top-0 start-50 translate-middle-x mt-3`;
    toast.style.zIndex = '9999';
    toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

/**
 * Format currency
 */
function formatCurrency(amount) {
    return new Intl.NumberFormat('ar-EG', {
        style: 'currency',
        currency: 'EGP'
    }).format(amount);
}

/**
 * Format date
 */
function formatDate(date) {
    return new Intl.DateTimeFormat('ar-EG').format(new Date(date));
}

// ==================== Export for use in other scripts ====================
window.MedGuide = {
    filterTable,
    showNotification,
    formatCurrency,
    formatDate
};
