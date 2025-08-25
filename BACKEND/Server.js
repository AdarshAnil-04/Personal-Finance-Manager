require('dotenv').config();
//basic requirements
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();
const morgan=require('morgan');
const port = process.env.PORT || 3009;
const router=require('./Routes/authRoutes');

//middle ware section


app.use(morgan('dev'));
app.use(express.json());
app.use(cors());

//user route
app.use('/auth',router);

//protected route
app.use('/protected',require('./Routes/protectedRoutes'))

//transaction route
app.use('/transaction',require('./Routes/transactionRoutes'))

app.get('/',(req,res)=>
{
    res.send('Server Started for finance manager');
})


//mongoose connectivity
mongoose.connect(process.env.MONGO_URL).then(()=>{console.log("connected to mongo db")}).catch((error)=>{console.log(`${error}`)});

//server connection
app.listen(port,console.log(`Server running on the port ${port}`))