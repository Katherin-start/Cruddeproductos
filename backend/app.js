require('dotenv').config();
const express = require('express');
const conectarDB = require('./config/db');
const cors = require('cors');

const app = express();

conectarDB();

app.use(cors());
app.use(express.json());

app.use('/productos', require('./routes/productos'));

app.listen(process.env.PORT, () => {
    console.log("Servidor corriendo...");
});