document.addEventListener('DOMContentLoaded', () => {
    // Initialize common layout elements with active menu ID
    initializeLayout('menu-reports');

    const employees = EmployeeDB.getEmployees();

    if (employees.length === 0) {
        showToast('No employee records found. Dashboard displays empty sets.', 'warning');
        return;
    }

    // 1. Calculate Aggregates
    const salaries = employees.map(emp => parseFloat(emp.salary || 0));
    const totalPayroll = salaries.reduce((sum, sal) => sum + sal, 0);
    const avgSalary = Math.round(totalPayroll / employees.length);
    const maxSalary = Math.max(...salaries);
    const minSalary = Math.min(...salaries);

    // Update Stats Cards
    document.getElementById('rep-total-payroll').textContent = `$${totalPayroll.toLocaleString()}`;
    document.getElementById('rep-avg-salary').textContent = `$${avgSalary.toLocaleString()}`;
    document.getElementById('rep-max-salary').textContent = `$${maxSalary.toLocaleString()}`;
    document.getElementById('rep-min-salary').textContent = `$${minSalary.toLocaleString()}`;

    // 2. Aggregate Department Statistics
    const deptStats = {};
    DEPARTMENTS.forEach(dept => {
        deptStats[dept] = {
            count: 0,
            totalSalary: 0,
            totalAttendance: 0
        };
    });

    employees.forEach(emp => {
        const dept = emp.department;
        if (deptStats[dept]) {
            deptStats[dept].count++;
            deptStats[dept].totalSalary += parseFloat(emp.salary || 0);
            deptStats[dept].totalAttendance += parseFloat(emp.attendance || 90);
        }
    });

    // Populate Department Summary Table
    const summaryTableBody = document.getElementById('reportsSummaryTableBody');
    let summaryHTML = '';

    DEPARTMENTS.forEach(dept => {
        const stats = deptStats[dept];
        const avgSal = stats.count > 0 ? Math.round(stats.totalSalary / stats.count) : 0;
        const avgAtt = stats.count > 0 ? Math.round(stats.totalAttendance / stats.count) : 0;

        summaryHTML += `
            <tr>
                <td style="font-weight: 600; color: var(--text-light);">${dept}</td>
                <td><span class="badge badge-info">${stats.count}</span></td>
                <td>$${avgSal.toLocaleString()}</td>
                <td>$${stats.totalSalary.toLocaleString()}</td>
                <td>
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-weight: 500;">${avgAtt}%</span>
                        <div style="flex: 1; height: 6px; background: rgba(255,255,255,0.05); border-radius: 4px; overflow: hidden; width: 60px;">
                            <div style="height: 100%; width: ${avgAtt}%; background: var(--accent-green); border-radius: 4px;"></div>
                        </div>
                    </div>
                </td>
            </tr>
        `;
    });
    summaryTableBody.innerHTML = summaryHTML;

    // 3. Render Chart 1: Department Pie Chart
    const deptLabels = DEPARTMENTS.filter(dept => deptStats[dept].count > 0);
    const deptCounts = deptLabels.map(dept => deptStats[dept].count);

    new Chart(document.getElementById('repDeptPieChart').getContext('2d'), {
        type: 'pie',
        data: {
            labels: deptLabels,
            datasets: [{
                data: deptCounts,
                backgroundColor: [
                    'rgba(0, 120, 212, 0.7)',
                    'rgba(155, 89, 182, 0.7)',
                    'rgba(46, 204, 113, 0.7)',
                    'rgba(230, 126, 34, 0.7)',
                    'rgba(0, 240, 255, 0.7)',
                    'rgba(231, 76, 60, 0.7)'
                ],
                borderColor: 'rgba(255, 255, 255, 0.08)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: { color: '#94a3b8', font: { family: 'Outfit', size: 11 } }
                }
            }
        }
    });

    // 4. Render Chart 2: Salary Ranges Bar Chart
    const salaryBins = {
        'Under $60K': 0,
        '$60K - $80K': 0,
        '$80K - $100K': 0,
        '$100K - $120K': 0,
        'Over $120K': 0
    };

    employees.forEach(emp => {
        const sal = emp.salary;
        if (sal < 60000) salaryBins['Under $60K']++;
        else if (sal >= 60000 && sal < 80000) salaryBins['$60K - $80K']++;
        else if (sal >= 80000 && sal < 100000) salaryBins['$80K - $100K']++;
        else if (sal >= 100000 && sal < 120000) salaryBins['$100K - $120K']++;
        else salaryBins['Over $120K']++;
    });

    new Chart(document.getElementById('repSalaryRangeChart').getContext('2d'), {
        type: 'bar',
        data: {
            labels: Object.keys(salaryBins),
            datasets: [{
                label: 'Employees Count',
                data: Object.values(salaryBins),
                backgroundColor: 'rgba(0, 240, 255, 0.5)',
                borderColor: 'var(--accent-cyan)',
                borderWidth: 1.5,
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8', stepSize: 1, font: { family: 'Outfit' } } },
                x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { family: 'Outfit' } } }
            },
            plugins: { legend: { display: false } }
        }
    });

    // 5. Render Chart 3: Attendance Radar Chart
    const attLabels = DEPARTMENTS;
    const attData = DEPARTMENTS.map(dept => {
        const stats = deptStats[dept];
        return stats.count > 0 ? Math.round(stats.totalAttendance / stats.count) : 0;
    });

    new Chart(document.getElementById('repAttendanceChart').getContext('2d'), {
        type: 'radar',
        data: {
            labels: attLabels,
            datasets: [{
                label: 'Attendance Rate (%)',
                data: attData,
                backgroundColor: 'rgba(46, 204, 113, 0.2)',
                borderColor: 'var(--accent-green)',
                pointBackgroundColor: 'var(--accent-green)',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: { color: 'rgba(255, 255, 255, 0.05)' },
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    pointLabels: { color: '#94a3b8', font: { family: 'Outfit', size: 10 } },
                    ticks: { display: false },
                    min: 0,
                    max: 100
                }
            },
            plugins: { legend: { display: false } }
        }
    });

    // 6. Render Chart 4: Department Budget Allocation (Polar Area)
    const budgetLabels = DEPARTMENTS.filter(dept => deptStats[dept].totalSalary > 0);
    const budgetData = budgetLabels.map(dept => deptStats[dept].totalSalary);

    new Chart(document.getElementById('repBudgetAllocationChart').getContext('2d'), {
        type: 'polarArea',
        data: {
            labels: budgetLabels,
            datasets: [{
                data: budgetData,
                backgroundColor: [
                    'rgba(0, 120, 212, 0.6)',
                    'rgba(155, 89, 182, 0.6)',
                    'rgba(46, 204, 113, 0.6)',
                    'rgba(230, 126, 34, 0.6)',
                    'rgba(0, 240, 255, 0.6)',
                    'rgba(231, 76, 60, 0.6)'
                ],
                borderColor: 'rgba(255, 255, 255, 0.1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { display: false }
                }
            },
            plugins: {
                legend: {
                    position: 'right',
                    labels: { color: '#94a3b8', font: { family: 'Outfit', size: 11 } }
                }
            }
        }
    });
});
