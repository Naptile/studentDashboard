const express = require ('express');
const dotenv =require('dotenv');
const connectDB = require('./config/db')
const cors = require('cors')

dotenv.config();

const app =express();

//middleware

app.use(express.json());
app.use (cors({
origin:"https://student-dashboard-two-gilt.vercel.app/",
methods:["GET","PUT","POST","DELETE"],
credentials:true
}));
//connect DB

connectDB();

//ROUTES

app.use('/students',require('./routes/studentRoutes'));

//Default Route Home

app.get('/', (req,res) =>{
     res.send('API server for Express Js is up and running..');

});

//start server

const PORT =process.env.PORT || 5000;

app.listen(PORT, ()=>console.log(`server running on https://student-dashboard-two-gilt.vercel.app/:${PORT}`))
   
