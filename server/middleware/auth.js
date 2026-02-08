const jwt = require("jsonwebtoken");

module.exports = (req,res,next) => {
    const token = req.headers.authorization;
    if(!token) return res.status(401).json("No Token");

    try{
       const decoded = jwt.verify(token,process.env.JWT_SECRET);
       req.userId = decoded.userId;
       next();
    } catch(err){
       console.error(err);
       res.status(401).json("Invalid token");
    }
} 