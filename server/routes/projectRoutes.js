const router = require("express").Router();
const Project = require("./../models/Project");
const auth = require("./../middleware/auth");

router.get("/",auth,async (req,res)=>{
    try {
        const projects = await Project.find({ userId: req.userId });
        res.json(projects);
    } catch (err) {
        console.error(err);
        res.status(500).json('Server error');
    }
})

router.post("/",auth,async (req,res)=>{
    const project = await Project.create({
        title:req.body.title,
        userId:req.userId
    });

    res.json(project);
})

router.delete("/:id",auth,async (req,res)=> {
    await Project.findByIdAndDelete(req.params.id);
    res.json("Deleted");
})

module.exports = router;