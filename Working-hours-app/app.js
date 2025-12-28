const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Custom Middleware to verify time of request
const workingHoursMiddleware = (req, res, next) => {
    const d = new Date();
    const dayOfWeek = d.getDay(); // 0 is Sunday, 1 is Monday, ..., 6 is Saturday
    const hour = d.getHours();

    // Check if it's Monday to Friday (1 to 5) and between 9am (9) and 5pm (17)
    if (dayOfWeek >= 1 && dayOfWeek <= 5 && hour >= 9 && hour < 17) {
        next(); // Proceed to the next middleware/route handler
    } else {
        res.status(403).send('<h1>Sorry, the web application is only available during working hours (Monday to Friday, 9am to 5pm).</h1>');
    }
};

// Serve static files (CSS) from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Apply the working hours middleware to all routes
app.use(workingHoursMiddleware);

// Define routes to serve HTML pages
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'home.html'));
});

app.get('/services', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'services.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
