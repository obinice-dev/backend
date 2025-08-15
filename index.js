
// const http = require('http');

// const port = 3000;
const hostname = '127.0.0.1' ||  'localhost' //note: you can just write 'localhost' as your hostname.

// const server = http.createServer((req, res) => {
//     res.statuscode = 200;
//     res.setHeader('content-Type', 'text/plain');
//     res.end("Welcome to my World.")
// });


// server.listen(PORT, hostname, () => {
//     console.log(`Server running at http://${hostname}:${port}/`);
// });



// require('dotenv').config();
// const PORT = process.env.PORT || 3000;
// const  app = express()

const express = require('express'); 
const app = express();

const PORT = 3000;


// app.listen(PORT, () => {
//     console.log('Server running on 3000');
// });

app.get('/', (req, res) => {
    res.send('Hello, World!\n\nThis is a simple Express.js server.\n')
})

app.listen(PORT, hostname,  () => {
    console.log(`Server is running on http://${hostname}:${PORT}`)
});

