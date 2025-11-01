const userModel = require('../models/userModel');
const jwt = require('jsonwebtoken');

const protect =  async(req,res,next) => {
    
    if(!req.headers.authorization){
        console.log("inside if block");
        return res.status(401).json({msg : " token missing"});
    }
    
    let token; 
    if(  req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token,process.env.JWT_SECRET);
            req.user = await userModel.findById(decoded.id);
            next();
        } catch (error) {
            res.status(401).json({msg : "Not Authorized User, token failed"});
        }
       
    }
}

const isAdmin = (req , res , next)  => {
    if(  req.user.role === 'admin'){
        next();
    } else {
        res.status(403).json({ msg : "Not authorized to access this route" });
    }
}

module.exports = { protect, isAdmin };