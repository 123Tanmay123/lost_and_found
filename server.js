require('dotenv').config();

const express = require('express');
const connectDb = require('./config/dataBase');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(express.json());


app.use(express.static(path.join(__dirname, 'frontend')));


const itemRoutes = require('./routes/itemRoutes');
app.use('/api/items', itemRoutes);


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

connectDb().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
        console.log(`Frontend is ready at: http://localhost:${PORT}`);
    });
});