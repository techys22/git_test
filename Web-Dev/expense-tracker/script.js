// ===== STATE =====
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];
const BUDGET = 5000;

// ===== CATEGORY ICONS =====
const categoryIcons = {
    food: '🍕',
    transport: '🚗',
    entertainment: '🎬',
    health: '💊',
    education: '📚',
    shopping: '🛍️',
    other: '📦'
};

// ===== DOM ELEMENTS =====
const expenseNameInput = document.getElementById('expense-name');
const expenseAmountInput = document.getElementById('expense-amount');
const expenseCategorySelect = document.getElementById('expense-category');
const addBtn = document.getElementById('add-btn');
const expenseList = document.getElementById('expense-list');
const emptyState = document.getElementById('empty-state');
const searchInput = document.getElementById('search-input');
const filterCategory = document.getElementById('filter-category');

// ===== ADD EXPENSE =====
function addExpense() {
    const name = expenseNameInput.value.trim();
    const amount = parseFloat(expenseAmountInput.value);
    const category = expenseCategorySelect.value;

    // Validation
    if(!name || !amount || !category) {
        alert('Please fill all fields!');
        return;
    }
    if(amount <= 0) {
        alert('Amount must be positive!');
        return;
    }

    // Create expense object
    const expense = {
        id: Date.now(),
        name,
        amount,
        category,
        date: new Date().toLocaleDateString()
    };

    // Add to array
    expenses.push(expense);
    saveExpenses();

    // Clear form
    expenseNameInput.value = '';
    expenseAmountInput.value = '';
    expenseCategorySelect.value = '';

    // Re-render
    renderExpenses();
    updateSummary();
    updateChart();
    updateStats()
}

// ===== DELETE EXPENSE =====
function deleteExpense(id) {
    expenses = expenses.filter(e => e.id !== id);
    saveExpenses();
    renderExpenses();
    updateSummary();
    updateChart();
    updateStats()
}

// ===== SAVE TO LOCALSTORAGE =====
function saveExpenses() {
    localStorage.setItem('expenses', JSON.stringify(expenses));
}

// ===== UPDATE SUMMARY =====
function updateSummary() {
    // reduce to calculate total
    const total = expenses.reduce((sum, e) => sum + e.amount, 0);
    const remaining = BUDGET - total;

    document.getElementById('total-amount').textContent =
        `₹${total.toLocaleString()}`;
    document.getElementById('remaining-amount').textContent =
        `₹${remaining.toLocaleString()}`;

    // Change color if over budget
    const remainingEl = document.getElementById('remaining-amount');
    remainingEl.style.color = remaining < 0 ? '#e74c3c' : '#2ecc71';
}

// ===== GET FILTERED EXPENSES =====
function getFilteredExpenses() {
    const searchTerm = searchInput.value.toLowerCase();
    const categoryFilter = filterCategory.value;

    return expenses
        .filter(e => {
            // filter by search
            const matchSearch = e.name.toLowerCase()
                .includes(searchTerm);
            // filter by category
            const matchCategory = categoryFilter === 'all' ||
                e.category === categoryFilter;
            return matchSearch && matchCategory;
        })
        // sort by newest first
        .sort((a, b) => b.id - a.id);
}

// ===== RENDER EXPENSES =====
function renderExpenses() {
    const filtered = getFilteredExpenses();

    if(filtered.length === 0) {
        expenseList.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';

    // map to create HTML for each expense
    expenseList.innerHTML = filtered.map(expense => `
        <div class="expense-item">
            <div class="expense-icon">
                ${categoryIcons[expense.category] || '📦'}
            </div>
            <div class="expense-info">
                <div class="expense-name">${expense.name}</div>
                <div class="expense-category">
                    ${expense.category} • ${expense.date}
                </div>
            </div>
            <div class="expense-amount">
                -₹${expense.amount.toLocaleString()}
            </div>
            <button class="delete-btn"
                onclick="deleteExpense(${expense.id})">
                🗑️
            </button>
        </div>
    `).join('');
}

// ===== EVENT LISTENERS =====
addBtn.addEventListener('click', addExpense);

expenseNameInput.addEventListener('keypress', (e) => {
    if(e.key === 'Enter') addExpense();
});

searchInput.addEventListener('input', renderExpenses);
filterCategory.addEventListener('change', renderExpenses);

// Chart instance
let chart = null;

// Update chart
function updateChart() {
    if(expenses.length === 0) {
        document.getElementById('chart-section').style.display = 'none';
        return;
    }

    document.getElementById('chart-section').style.display = 'block';

    // Group expenses by category using reduce
    const categoryTotals = expenses.reduce((acc, expense) => {
        acc[expense.category] = (acc[expense.category] || 0)
            + expense.amount;
        return acc;
    }, {});

    const labels = Object.keys(categoryTotals);
    const data = Object.values(categoryTotals);

    const colors = [
        '#667eea', '#e74c3c', '#2ecc71',
        '#f39c12', '#9b59b6', '#1abc9c', '#e67e22'
    ];

    // Destroy existing chart before creating new one
    if(chart) chart.destroy();

    const ctx = document.getElementById('expense-chart').getContext('2d');
    chart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels.map(l =>
                `${categoryIcons[l]} ${l}`),
            datasets: [{
                data: data,
                backgroundColor: colors.slice(0, labels.length),
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { padding: 15 }
                }
            }
        }
    });
}

let budget = parseInt(localStorage.getItem('budget')) || 5000;

document.getElementById('budget-amount').textContent =
    `₹${budget.toLocaleString()}`;

document.getElementById('edit-budget')
    .addEventListener('click', () => {
        const newBudget = prompt('Enter new budget:', budget);
        if(newBudget && !isNaN(newBudget) && newBudget > 0) {
            budget = parseInt(newBudget);
            localStorage.setItem('budget', budget);
            document.getElementById('budget-amount').textContent =
                `₹${budget.toLocaleString()}`;
            updateSummary();
        }
    });

    // CSV 

    document.getElementById('export-btn')
    .addEventListener('click', () => {
        if(expenses.length === 0) {
            alert('No expenses to export!');
            return;
        }

        // Create CSV content
        const headers = ['Name', 'Amount', 'Category', 'Date'];
        const rows = expenses.map(e =>
            [e.name, e.amount, e.category, e.date]
        );

        const csvContent = [headers, ...rows]
            .map(row => row.join(','))
            .join('\n');

        // Download file
        const blob = new Blob([csvContent],
            { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'expenses.csv';
        a.click();
    });

    //Monthly Summary 

function updateStats() {
    if (expenses.length === 0) {
        document.getElementById('stats-section')
            .style.display = 'none';
        return;
    }

    document.getElementById('stats-section')
        .style.display = 'block';

    // Count
    document.getElementById('stat-count').textContent =
        expenses.length;

    // Highest
    const highest = Math.max(...expenses.map(e => e.amount));
    document.getElementById('stat-highest').textContent =
        `₹${highest.toLocaleString()}`;

    // Average (assume 30 day month)
    const total = expenses.reduce((s, e) => s + e.amount, 0);
    const avg = Math.round(total / 30);
    document.getElementById('stat-avg').textContent =
        `₹${avg.toLocaleString()}`;

    // Most spent category
    const catTotals = expenses.reduce((acc, e) => {
        acc[e.category] = (acc[e.category] || 0) + e.amount;
        return acc;
    }, {});
    const topCat = Object.entries(catTotals)
        .sort((a, b) => b[1] - a[1])[0][0];
    document.getElementById('stat-category').textContent =
        `${categoryIcons[topCat]} ${topCat}`;
}
// ===== INITIALIZE =====
renderExpenses();
updateSummary();
updateChart();
updateStats()