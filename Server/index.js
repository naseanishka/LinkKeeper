import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';

import linkRoutes from './routes/link.routes.js';


dotenv.config();

const app = express();
const port = process.env.PORT || 8000;


//Middlewares
app.use(express.json());

// Link routes
app.use('/api/links', linkRoutes);

// Connect to MongoDB
connectDB();


//Basic Route
app.get('/', (req, res)=>{
    res.send("Chal raha hai backend");
})

//start the server
app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`);
})