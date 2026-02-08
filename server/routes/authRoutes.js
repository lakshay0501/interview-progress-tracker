const router = require("express").Router();
const User = require("./../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

router.post('/signup',async (req,res)=>{
    const hashed = await bcrypt.hash(req.body.password,10);
    await User.create({email:req.body.email,password:hashed});
    res.json("User created"); 
})

router.post('/signin', async (req,res)=>{
    try {
        const user = await User.findOne({ email: req.body.email });
        if (!user) return res.status(400).send("Invalid email or password");

        const matched = await bcrypt.compare(req.body.password, user.password);
        if (!matched) return res.status(400).send("Invalid email or password");

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);
        res.json({ token });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
})

module.exports = router;