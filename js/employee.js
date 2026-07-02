// Authentication Guard
function checkAuth() {
    const isLoggedIn = sessionStorage.getItem('ems_logged_in') === 'true' || localStorage.getItem('ems_remember_me') === 'true';
    if (!isLoggedIn) {
        window.location.href = 'index.html';
    }
}

// Perform auth guard immediately
checkAuth();

// Global Constants & Mock Data
const DEPARTMENTS = ['IT', 'Product', 'HR', 'QA', 'Sales', 'Finance'];
const DESIGNATIONS = {
    'IT': ['Software Engineer', 'Senior Developer', 'DevOps Engineer', 'Security Architect', 'IT Support'],
    'Product': ['Product Manager', 'UX Designer', 'Business Analyst'],
    'HR': ['HR Specialist', 'HR Manager', 'Talent Acquisition'],
    'QA': ['QA Tester', 'QA Lead', 'Automation Engineer'],
    'Sales': ['Account Executive', 'Sales Manager', 'Customer Success'],
    'Finance': ['Financial Analyst', 'Controller', 'Accountant']
};

const AVATAR_COLORS = ['#0078d4', '#2ecc71', '#9b59b6', '#e67e22', '#00f0ff', '#e74c3c'];

// Helper to generate dynamic SVG Avatars
function generateAvatarSVG(initials, color) {
    const safeColor = color || AVATAR_COLORS[0];
    return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="${encodeURIComponent(safeColor)}" stroke="%23ffffff" stroke-width="2"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="%23ffffff" font-size="38" font-family="Outfit, sans-serif" font-weight="600">${initials}</text></svg>`;
}

const DEFAULT_EMPLOYEES = [
    {
        id: 'EMS1001',
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@company.com',
        phone: '123-456-7890',
        designation: 'Senior Developer',
        department: 'IT',
        salary: 95000,
        avatarColor: '#0078d4',
        initials: 'JD',
        status: 'Active',
        attendance: 98
    },
    {
        id: 'EMS1002',
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane.smith@company.com',
        phone: '123-456-7891',
        designation: 'Product Manager',
        department: 'Product',
        salary: 105000,
        avatarColor: '#9b59b6',
        initials: 'JS',
        status: 'Active',
        attendance: 95
    },
    {
        id: 'EMS1003',
        firstName: 'Bob',
        lastName: 'Johnson',
        email: 'bob.johnson@company.com',
        phone: '123-456-7892',
        designation: 'HR Specialist',
        department: 'HR',
        salary: 62000,
        avatarColor: '#2ecc71',
        initials: 'BJ',
        status: 'Active',
        attendance: 92
    },
    {
        id: 'EMS1004',
        firstName: 'Alice',
        lastName: 'Williams',
        email: 'alice.williams@company.com',
        phone: '123-456-7893',
        designation: 'QA Lead',
        department: 'QA',
        salary: 80000,
        avatarColor: '#e67e22',
        initials: 'AW',
        status: 'Active',
        attendance: 96
    },
    {
        id: 'EMS1005',
        firstName: 'Charlie',
        lastName: 'Brown',
        email: 'charlie.brown@company.com',
        phone: '123-456-7894',
        designation: 'DevOps Engineer',
        department: 'IT',
        salary: 92000,
        avatarColor: '#00f0ff',
        initials: 'CB',
        status: 'Active',
        attendance: 99
    }
];

// Local Storage Manager class
class EmployeeDB {
    static getEmployees() {
        let employees = localStorage.getItem('ems_employees');
        if (!employees) {
            localStorage.setItem('ems_employees', JSON.stringify(DEFAULT_EMPLOYEES));
            employees = localStorage.getItem('ems_employees');
        }
        return JSON.parse(employees);
    }

    static saveEmployees(employees) {
        localStorage.setItem('ems_employees', JSON.stringify(employees));
    }

    static getEmployee(id) {
        const employees = this.getEmployees();
        return employees.find(emp => emp.id === id);
    }

    static addEmployee(employeeData) {
        const employees = this.getEmployees();
        
        // Generate new ID (find max ID and increment)
        let maxId = 1000;
        employees.forEach(emp => {
            const numericId = parseInt(emp.id.replace('EMS', ''));
            if (!isNaN(numericId) && numericId > maxId) {
                maxId = numericId;
            }
        });
        const newId = `EMS${maxId + 1}`;
        
        const initials = `${employeeData.firstName.charAt(0)}${employeeData.lastName.charAt(0)}`.toUpperCase();
        
        const newEmployee = {
            id: newId,
            ...employeeData,
            initials: initials,
            status: 'Active',
            attendance: Math.floor(Math.random() * (100 - 85 + 1)) + 85 // random attendance between 85 and 100
        };

        employees.push(newEmployee);
        this.saveEmployees(employees);
        this.logActivity(`Added new employee: ${newEmployee.firstName} ${newEmployee.lastName} (${newEmployee.id})`);
        return newEmployee;
    }

    static updateEmployee(id, updatedData) {
        const employees = this.getEmployees();
        const index = employees.findIndex(emp => emp.id === id);
        
        if (index !== -1) {
            const initials = `${updatedData.firstName.charAt(0)}${updatedData.lastName.charAt(0)}`.toUpperCase();
            employees[index] = {
                ...employees[index],
                ...updatedData,
                initials: initials
            };
            this.saveEmployees(employees);
            this.logActivity(`Updated employee details: ${employees[index].firstName} ${employees[index].lastName} (${id})`);
            return true;
        }
        return false;
    }

    static deleteEmployee(id) {
        const employees = this.getEmployees();
        const emp = this.getEmployee(id);
        const filtered = employees.filter(emp => emp.id !== id);
        
        if (filtered.length !== employees.length) {
            this.saveEmployees(filtered);
            if (emp) {
                this.logActivity(`Deleted employee: ${emp.firstName} ${emp.lastName} (${id})`);
            }
            return true;
        }
        return false;
    }

    static logActivity(description) {
        let activities = localStorage.getItem('ems_activities');
        if (!activities) {
            activities = [];
        } else {
            activities = JSON.parse(activities);
        }

        const newActivity = {
            id: 'ACT' + Date.now(),
            description: description,
            timestamp: new Date().toISOString()
        };

        activities.unshift(newActivity);
        // Limit to 10 activities
        if (activities.length > 10) {
            activities = activities.slice(0, 10);
        }
        localStorage.setItem('ems_activities', JSON.stringify(activities));
    }

    static getActivities() {
        let activities = localStorage.getItem('ems_activities');
        if (!activities) {
            // Default initial activities
            const initialActivities = [
                { id: 'ACT1', description: 'System initialized and mock database loaded', timestamp: new Date(Date.now() - 3600000 * 2).toISOString() },
                { id: 'ACT2', description: 'Admin user logged into dashboard', timestamp: new Date(Date.now() - 600000).toISOString() }
            ];
            localStorage.setItem('ems_activities', JSON.stringify(initialActivities));
            return initialActivities;
        }
        return JSON.parse(activities);
    }
}

// Toast Notifications Module for all pages
function showToast(message, type = 'info') {
    let container = document.getElementById('toastContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    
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
    
    container.appendChild(toast);
    
    // Trigger reflow
    setTimeout(() => {
        toast.classList.add('active');
    }, 10);

    setTimeout(() => {
        toast.classList.remove('active');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// Custom Dialog Confirm box
function confirmAction(title, message, confirmBtnText, callback) {
    let overlay = document.getElementById('dialogOverlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'dialogOverlay';
        overlay.className = 'modal-overlay';
        overlay.innerHTML = `
            <div class="modal-card">
                <div class="modal-header danger">
                    <i class="fa-solid fa-triangle-exclamation"></i>
                    <h2 id="dialogTitle">Confirmation</h2>
                </div>
                <div class="modal-body" id="dialogMessage">Are you sure you want to perform this action?</div>
                <div class="modal-actions">
                    <button type="button" class="btn btn-secondary" id="dialogCancelBtn">Cancel</button>
                    <button type="button" class="btn btn-danger" id="dialogConfirmBtn">Delete</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
    }

    document.getElementById('dialogTitle').textContent = title;
    document.getElementById('dialogMessage').textContent = message;
    
    const confirmBtn = document.getElementById('dialogConfirmBtn');
    confirmBtn.textContent = confirmBtnText;

    const closeDialog = () => {
        overlay.classList.remove('active');
    };

    const handleConfirm = () => {
        closeDialog();
        callback();
        confirmBtn.removeEventListener('click', handleConfirm);
    };

    confirmBtn.addEventListener('click', handleConfirm);
    document.getElementById('dialogCancelBtn').onclick = closeDialog;
    
    // Show Modal
    overlay.classList.add('active');
}

// Common Layout Init (Sidebar Toggler, Logout Handler, Profile Display)
function initializeLayout(activePageId) {
    // Sidebar active item styling
    const menuItems = document.querySelectorAll('.sidebar-menu li');
    menuItems.forEach(item => {
        if (item.id === activePageId) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Toggle Sidebar
    const toggleBtn = document.getElementById('toggleSidebar');
    const sidebar = document.querySelector('.sidebar');
    
    // Retrieve collapsed status from localStorage
    const sidebarCollapsed = localStorage.getItem('ems_sidebar_collapsed') === 'true';
    if (sidebarCollapsed && sidebar) {
        sidebar.classList.add('collapsed');
    }

    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
            localStorage.setItem('ems_sidebar_collapsed', sidebar.classList.contains('collapsed'));
            
            // Dispatch window resize event so charts can recalculate layout size
            setTimeout(() => {
                window.dispatchEvent(new Event('resize'));
            }, 300);
        });
    }

    // Header profile text info
    const userNameElement = document.querySelector('.user-name');
    if (userNameElement) {
        userNameElement.textContent = 'Administrator';
    }

    // Logout Action
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            confirmAction(
                'Confirm Logout',
                'Are you sure you want to end your session and log out of the dashboard?',
                'Log Out',
                () => {
                    sessionStorage.removeItem('ems_logged_in');
                    sessionStorage.removeItem('ems_username');
                    localStorage.removeItem('ems_remember_me');
                    window.location.href = 'index.html';
                }
            );
        });
    }
}
