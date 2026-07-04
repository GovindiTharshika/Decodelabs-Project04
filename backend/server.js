const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Enable CORS for all routes (to allow frontend on different port/domain)
app.use(cors());

// Middleware to parse JSON bodies
app.use(express.json());

// In-memory data store for interns
let interns = [
    { id: 1, name: 'Alice Smith', role: 'Frontend Intern' },
    { id: 2, name: 'Bob Jones', role: 'Backend Intern' }
];

// GET endpoint to fetch all interns
app.get('/api/interns', (req, res) => {
    // Simulate network delay to demonstrate asynchronous loading
    setTimeout(() => {
        res.json(interns);
    }, 1000);
});

// POST endpoint to register a new intern
app.post('/api/interns', (req, res) => {
    const { name, role } = req.body;
    
    if (!name || !role) {
        return res.status(400).json({ error: 'Name and role are required' });
    }
    
    const newIntern = {
        id: interns.length > 0 ? interns[interns.length - 1].id + 1 : 1,
        name,
        role
    };
    
    interns.push(newIntern);
    res.status(201).json(newIntern);
});

app.listen(PORT, () => {
    console.log(`Backend server is running on http://localhost:${PORT}`);
});
