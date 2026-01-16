const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;
const DATA_FILE = path.join(__dirname, 'data.json');

app.use(cors());
app.use(express.json());

// Helper to read data
const readData = () => {
    try {
        if (!fs.existsSync(DATA_FILE)) {
            // Initialize if not exists
            const initialData = { submissions: [] };
            fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
            return initialData;
        }
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error("Error reading data:", error);
        return { submissions: [] };
    }
};

// Helper to write data
const writeData = (data) => {
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    } catch (error) {
        console.error("Error writing data:", error);
    }
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const allowedSubjects = [
    "General Inquiry",
    "Technical Support",
    "Feedback",
    "Partnership",
    "Other"
];

// GET /api/contact - Get All Submissions
app.get('/api/contact', (req, res) => {
    const data = readData();
    res.status(200).json(data);
});

// POST /api/contact - Submit Contact Form
app.post('/api/contact', (req, res) => {
    const { name, email, subject, message } = req.body;
    const errors = {};

    // Backend Validation
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
        errors.name = "Name must be at least 2 characters";
    }

    if (!email || typeof email !== 'string' || !emailRegex.test(email)) {
        errors.email = "Invalid email format";
    }

    if (!subject || typeof subject !== 'string' || !allowedSubjects.includes(subject)) {
        errors.subject = "Subject is required and must be valid";
    }

    if (!message || typeof message !== 'string' || message.trim().length < 10) {
        errors.message = "Message must be at least 10 characters";
    }

    if (Object.keys(errors).length > 0) {
        return res.status(400).json({ errors });
    }

    // Save Data
    const data = readData();
    // Auto-increment ID based on last item or starts at 1
    const lastId = data.submissions.length > 0 ? data.submissions[data.submissions.length - 1].id : 0;
    const newId = lastId + 1;

    const newSubmission = {
        id: newId,
        name: name.trim(),
        email: email.trim(),
        subject,
        message: message.trim(),
        createdAt: new Date().toISOString()
    };

    data.submissions.push(newSubmission);
    writeData(data);

    res.status(201).json({
        id: newSubmission.id,
        message: "Thank you for your message!"
    });
});

// DELETE /api/contact/:id - Delete a submission
app.delete('/api/contact/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const data = readData();

    const index = data.submissions.findIndex(sub => sub.id === id);
    if (index === -1) {
        return res.status(404).json({ message: "Submission not found" });
    }

    data.submissions.splice(index, 1);
    writeData(data);

    res.status(200).json({ message: "Submission deleted successfully" });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
