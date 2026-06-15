const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

//initialize express appln
const app = express();
//activate cors middleware
app.use(cors());
app.use(express.json());

//connect to mongoDB

mongoose.connect('mongodb://localhost:27017/ticketDB')
.then(()=>console.log("Database / MongoDB Connected"))
.catch(err=>console.log(err));

//use routes

const ticketRoute = require('./Routes/TicketRoutes');
app.use('/api/tickets',ticketRoute);
app.listen(5000,()=>console.log("Server is running on port 5000"));

