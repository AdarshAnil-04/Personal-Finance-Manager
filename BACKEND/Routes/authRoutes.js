const express=require('express');
const {loginController,registerController}  = require('../Controllers/authControllers');

//router object
const router=express.Router();


router.get('/',(req,res)=>
{
    res.send('successfully maped to the route page')
})

//routers
router.post('/login',loginController);//    LOGIN
router.post('/register',registerController);//    REGISTER

module.exports=router;