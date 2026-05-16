const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const clearBtn = document.getElementById('clear-btn');
const resultsSection = document.getElementById('results-section');
const employeeList = document.getElementById('employee-list');
const sampleList = document.getElementById('sample-list');
const detailsSection = document.getElementById('details-section');
const detailsOutput = document.getElementById('details-output');
const closeDetailsBtn = document.getElementById('close-details');

const API_URL = 'http://localhost:3000';

const DEBUG_MODE = false;

async function searchEmployees() {
    const searchTerm = searchInput.value.trim();

    if (!searchTerm) {
        alert('Please enter a search term');
        return;
    }

    detailsSection.classList.add('hidden');

    try {
        searchBtn.disabled = true;
        searchBtn.textContent = 'Searching...';

        const response = await fetch(`${API_URL}/api/employees?search=${encodeURIComponent(searchTerm)}`);
        const data = await response.json();

        displayResults(data);

        searchBtn.disabled = false;
        searchBtn.textContent = 'Search';
    } catch (error) {
        alert(`Error: ${error.message}`);
        searchBtn.disabled = false;
        searchBtn.textContent = 'Search';
    }
}

function displayResults(data) {
    employeeList.innerHTML = '';
    
    if (!data.results || data.results.length === 0) {
        employeeList.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 30px; color: #64748b;">No employee records found</td></tr>';
        resultsSection.classList.remove('hidden');
        return;
    }

    data.results.forEach(employee => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${employee.id}</td>
            <td>${employee.name}</td>
            <td>${employee.department}</td>
            <td><span class="status-badge">Active</span></td>
            <td><button class="view-btn" onclick="viewEmployeeDetails('${employee.id}')">View Details</button></td>
        `;
        employeeList.appendChild(row);
    });

    resultsSection.classList.remove('hidden');
}

async function viewEmployeeDetails(employeeId) {
    try {
        let url = `${API_URL}/api/employee/${employeeId}`;
        if (DEBUG_MODE) {
            url += '?debug=true';
        } else {
            url += '?debug=false';
        }
        
        const response = await fetch(url);
        const data = await response.json();

        detailsOutput.textContent = JSON.stringify(data, null, 2);
        detailsSection.classList.remove('hidden');
        detailsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } catch (error) {
        alert(`Error: ${error.message}`);
    }
}

closeDetailsBtn.addEventListener('click', () => {
    detailsSection.classList.add('hidden');
});

searchBtn.addEventListener('click', searchEmployees);

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchEmployees();
    }
});


if (clearBtn) {
    clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        employeeList.innerHTML = '';
        resultsSection.classList.add('hidden');
        detailsSection.classList.add('hidden');
    });
}

if (sampleList) {
    sampleList.addEventListener('click', (e) => {
        const li = e.target.closest('li');
        if (!li) return;
        const query = li.getAttribute('data-query');
        if (!query) return;
        searchInput.value = query;
        searchEmployees();
    });
}
