document.addEventListener('DOMContentLoaded', () => {
    // Initialize common layout elements with active menu ID
    initializeLayout('menu-dashboard');

    // Retrieve database items
    const employees = EmployeeDB.getEmployees();
    const activities = EmployeeDB.getActivities();

    // Populate Statistics Cards
    document.getElementById('stat-total-employees').textContent = employees.length;
    
    // Departments calculation
    const uniqueDepts = [...new Set(employees.map(emp => emp.department))];
    document.getElementById('stat-departments').textContent = uniqueDepts.length || 0;

    // Attendance calculation
    const totalAttendance = employees.reduce((sum, emp) => sum + (emp.attendance || 90), 0);
    const avgAttendance = employees.length > 0 ? Math.round(totalAttendance / employees.length) : 0;
    document.getElementById('stat-attendance').textContent = `${avgAttendance}%`;

    // Active Users (simulated variable between 2 and 5)
    document.getElementById('stat-active-users').textContent = Math.floor(Math.random() * 4) + 2;

    // Populate Recent Activities
    const activityListContainer = document.getElementById('activityList');
    if (activityListContainer) {
        if (activities.length === 0) {
            activityListContainer.innerHTML = '<p style="color: var(--text-secondary); font-size: 0.95rem;">No recent activities found.</p>';
        } else {
            activityListContainer.innerHTML = activities.slice(0, 4).map(act => {
                const timeDiff = getTimeDifferenceString(new Date(act.timestamp));
                return `
                    <div class="activity-item">
                        <div class="activity-icon">
                            <i class="fa-solid fa-clock-rotate-left"></i>
                        </div>
                        <div class="activity-details">
                            <p>${act.description}</p>
                            <span>${timeDiff}</span>
                        </div>
                    </div>
                `;
            }).join('');
        }
    }

    // Populate DevOps Section parameters from Local Storage
    let pipelineState = localStorage.getItem('ems_pipeline_state');
    if (!pipelineState) {
        pipelineState = {
            branch: 'main',
            commitHash: 'a5d8f92',
            buildStatus: 'Success',
            dockerTag: 'ems-app:v1.0.0',
            pipelineStatus: 'Success'
        };
        localStorage.setItem('ems_pipeline_state', JSON.stringify(pipelineState));
    } else {
        pipelineState = JSON.parse(pipelineState);
    }

    document.getElementById('dashBranchName').textContent = pipelineState.branch;
    
    const buildStatusEl = document.getElementById('dashBuildStatus');
    buildStatusEl.textContent = pipelineState.buildStatus;
    if (pipelineState.buildStatus === 'Success') {
        buildStatusEl.style.color = 'var(--accent-green)';
    } else if (pipelineState.buildStatus === 'Running') {
        buildStatusEl.style.color = 'var(--accent-cyan)';
    } else {
        buildStatusEl.style.color = 'var(--accent-red)';
    }
    
    document.getElementById('dashDockerImage').textContent = pipelineState.dockerTag;

    // Notification Panel Simulation
    const notificationBtn = document.getElementById('notificationBtn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', () => {
            showToast('System Check: All microservices operating within normal limits.', 'success');
        });
    }

    // Render Charts
    renderCharts(employees, uniqueDepts);
});

// Helper for relative time formatting
function getTimeDifferenceString(date) {
    const seconds = Math.floor((new Date() - date) / 1000);
    let interval = Math.floor(seconds / 31536000);

    if (interval >= 1) return interval + " years ago";
    interval = Math.floor(seconds / 2592000);
    if (interval >= 1) return interval + " months ago";
    interval = Math.floor(seconds / 86400);
    if (interval >= 1) return interval + " days ago";
    interval = Math.floor(seconds / 3600);
    if (interval >= 1) return interval + (interval === 1 ? " hour ago" : " hours ago");
    interval = Math.floor(seconds / 60);
    if (interval >= 1) return interval + (interval === 1 ? " minute ago" : " minutes ago");
    return "just now";
}

// Chart Generation Function
function renderCharts(employees, departmentsList) {
    // 1. Department Composition Data (Count)
    const deptCounts = {};
    DEPARTMENTS.forEach(dept => {
        deptCounts[dept] = 0;
    });
    
    employees.forEach(emp => {
        if (deptCounts[emp.department] !== undefined) {
            deptCounts[emp.department]++;
        } else {
            deptCounts[emp.department] = 1;
        }
    });

    const deptLabels = Object.keys(deptCounts).filter(dept => deptCounts[dept] > 0);
    const deptData = deptLabels.map(dept => deptCounts[dept]);

    // Pie Chart
    const pieCtx = document.getElementById('deptPieChart').getContext('2d');
    new Chart(pieCtx, {
        type: 'doughnut',
        data: {
            labels: deptLabels,
            datasets: [{
                data: deptData,
                backgroundColor: [
                    'rgba(0, 120, 212, 0.75)',   // Blue
                    'rgba(155, 89, 182, 0.75)',  // Purple
                    'rgba(46, 204, 113, 0.75)',  // Green
                    'rgba(230, 126, 34, 0.75)',  // Orange
                    'rgba(0, 240, 255, 0.75)',   // Cyan
                    'rgba(231, 76, 60, 0.75)'    // Red
                ],
                borderColor: 'rgba(255, 255, 255, 0.1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#94a3b8',
                        font: {
                            family: 'Outfit'
                        }
                    }
                }
            }
        }
    });

    // 2. Average Salary by Department Data
    const deptSalaries = {};
    const deptTotals = {};

    employees.forEach(emp => {
        if (!deptSalaries[emp.department]) {
            deptSalaries[emp.department] = 0;
            deptTotals[emp.department] = 0;
        }
        deptSalaries[emp.department] += parseFloat(emp.salary || 0);
        deptTotals[emp.department]++;
    });

    const salaryLabels = Object.keys(deptTotals);
    const salaryData = salaryLabels.map(dept => {
        const total = deptTotals[dept];
        return total > 0 ? Math.round(deptSalaries[dept] / total) : 0;
    });

    // Bar Chart
    const barCtx = document.getElementById('salaryBarChart').getContext('2d');
    new Chart(barCtx, {
        type: 'bar',
        data: {
            labels: salaryLabels,
            datasets: [{
                label: 'Average Salary ($)',
                data: salaryData,
                backgroundColor: 'rgba(0, 120, 212, 0.5)',
                borderColor: 'var(--accent-blue)',
                borderWidth: 1.5,
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    },
                    ticks: {
                        color: '#94a3b8',
                        font: {
                            family: 'Outfit'
                        },
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#94a3b8',
                        font: {
                            family: 'Outfit'
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}
