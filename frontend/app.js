const API_BASE_URL = 'http://localhost:3000/api';

// DOM Elements
const internForm = document.getElementById('internForm');
const internNameInput = document.getElementById('internName');
const internRoleInput = document.getElementById('internRole');
const submitBtn = document.getElementById('submitBtn');
const formMessage = document.getElementById('formMessage');

const internsUl = document.getElementById('internsUl');
const listLoader = document.getElementById('listLoader');
const listError = document.getElementById('listError');
const refreshBtn = document.getElementById('refreshBtn');

// Helper to show messages in the form
function showMessage(text, isError = false) {
    formMessage.textContent = text;
    formMessage.className = `message ${isError ? 'error-message' : 'success-message'}`;
    formMessage.classList.remove('hidden');
    
    // Hide message after 3 seconds
    setTimeout(() => {
        formMessage.classList.add('hidden');
    }, 3000);
}

// Fetch Interns (GET Request)
async function fetchInterns() {
    // Show loader, hide list and errors
    listLoader.classList.remove('hidden');
    internsUl.classList.add('hidden');
    listError.classList.add('hidden');
    
    try {
        const response = await fetch(`${API_BASE_URL}/interns`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const interns = await response.json();
        renderInterns(interns);
        
        // Hide loader, show list
        listLoader.classList.add('hidden');
        internsUl.classList.remove('hidden');
    } catch (error) {
        console.error('Failed to fetch interns:', error);
        listLoader.classList.add('hidden');
        listError.textContent = 'Failed to connect to the backend server. Is it running?';
        listError.classList.remove('hidden');
    }
}

// Render the list of interns to the DOM
function renderInterns(interns) {
    internsUl.innerHTML = '';
    
    if (interns.length === 0) {
        const emptyLi = document.createElement('li');
        emptyLi.textContent = 'No interns registered yet.';
        emptyLi.style.textAlign = 'center';
        emptyLi.style.color = 'var(--text-muted)';
        internsUl.appendChild(emptyLi);
        return;
    }
    
    interns.forEach(intern => {
        const li = document.createElement('li');
        
        const nameDiv = document.createElement('div');
        nameDiv.className = 'intern-name';
        nameDiv.textContent = intern.name;
        
        const roleDiv = document.createElement('div');
        roleDiv.className = 'intern-role';
        roleDiv.textContent = intern.role;
        
        li.appendChild(nameDiv);
        li.appendChild(roleDiv);
        internsUl.appendChild(li);
    });
}

// Submit New Intern (POST Request)
async function submitIntern(event) {
    event.preventDefault(); // Prevent page reload
    
    const name = internNameInput.value.trim();
    const role = internRoleInput.value.trim();
    
    if (!name || !role) {
        showMessage('Please fill in all fields', true);
        return;
    }
    
    // Set loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    const payload = {
        name,
        role
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/interns`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const newIntern = await response.json();
        
        // Success
        showMessage(`Successfully registered ${newIntern.name}!`);
        internForm.reset();
        
        // Refresh the list to show the new intern
        fetchInterns();
        
    } catch (error) {
        console.error('Failed to register intern:', error);
        showMessage('Failed to register intern. Server might be down.', true);
    } finally {
        // Reset loading state
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
    }
}

// Event Listeners
internForm.addEventListener('submit', submitIntern);
refreshBtn.addEventListener('click', fetchInterns);

// Initial fetch on load
document.addEventListener('DOMContentLoaded', fetchInterns);
