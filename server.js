const express = require('express');
const path = require('path');
const app = express();

// Middleware to read form data
app.use(express.urlencoded({ extended: true }));

// Automatically serve the HTML files from the "public" folder
app.use(express.static('public'));

// POST Route: Receives the form data
app.post('/submit-name', (req, res) => {
    const name = req.body.username;
    
    // Redirect to display.html and pass the name as a "Query Parameter"
    // This looks like: /display.html?name=Alice
    res.redirect(`/display.html?name=${encodeURIComponent(name)}`);
});

app.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});