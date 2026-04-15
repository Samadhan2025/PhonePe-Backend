const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/db');
const swaggerUi = require('swagger-ui-express');
const authRoutes = require('./src/routes/authRoutes');


//swagger setup
let swaggerDocument={ };

try {
    swaggerDocument = require('./swagger.json');
} catch (err) {
    console.error('Error loading swagger.json:', err);
}

const app = express();  

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB();

const PORT = process.env.PORT || 3000;

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get('/', (req, res) => {
    res.send('phonepe backend system is running');
});

app.use('/api/auth', authRoutes);


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`swagger documentation available at http://localhost:${PORT}/api-docs`);
});
