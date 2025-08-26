const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// This line tells Express to serve static files from the current directory
app.use(express.static(__dirname));

// This route serves your index.html file when a user visits your website
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start the server
app.listen(port, () => {
    console.log('Server is running at http://localhost:${port}');
});
