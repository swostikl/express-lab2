const express = require('express');
const app = express();

const { getRoot } = require('./controllers'); // Import the controller function (getRoot is imported from controllers.js)

app.get('/', getRoot); //getRoot is used as a callback

const port = 3001;

//start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
