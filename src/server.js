import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import routes from './routes/index.js';

const app = express();
app.use(express.json());

// Register application routers
app.use('/', routes);

app.listen(3000, () => {    
    console.log('Server is running on http://localhost:3000');
}); 