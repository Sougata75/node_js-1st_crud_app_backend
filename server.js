import express from 'express';
import dataBaseConection from './src/config/databaseConfig.js';
import productRoute from './src/router/product.route.js'


const app = express();

//connect database
dataBaseConection();

//define body
app.use(express.json());

//define route
app.use('/api',productRoute);

const Port = 3008
app.listen(Port,() => {
    console.log("server is running on localhost: 3008")
});