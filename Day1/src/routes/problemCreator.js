const express=require('express');
const ProblemRouter= express.Router();
const adminMiddleware=require('../middleware/adminMiddleware');
const userMiddleware=require('../middleware/userMiddleware');
const {createProblem,updateProblem,deleteProblem,getProblemById,getAllProblems,solvedProblems}=require('../controllers/userProblem');

ProblemRouter.post('/create',adminMiddleware,createProblem);
ProblemRouter.put('/update/:id',adminMiddleware,updateProblem);
ProblemRouter.delete('/delete/:id',adminMiddleware,deleteProblem);

ProblemRouter.get('/ProblemBy/:id',userMiddleware,getProblemById);
ProblemRouter.get('/getAllProblem',userMiddleware,getAllProblems);
console.log("yahaa tkk to done h");
ProblemRouter.get('/ProblemSolvedByUser',userMiddleware,solvedProblems);

module.exports=ProblemRouter;
//Create
//fetch
//update
//delete
