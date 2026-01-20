const {getLanguageById,submitBatch,submitToken} = require("../utils/problemUtility");
const Problem = require("../models/Problem")
const User=require('../models/user');

const createProblem = async (req,res)=>{

 const {
  title,
  description,
  difficulty,
  tags,
  visibleTestCases,
  hiddenTestCases,
  startCode,
  referenceSolutions
} = req.body;

    try{
       
      for(const {language,completeCode} of referenceSolutions){
         

        // source_code:
        // language_id:
        // stdin: 
        // expectedOutput:

        const languageId = getLanguageById(language);
          
        // I am creating Batch submission
        const submissions = visibleTestCases.map((testcase)=>({
            source_code:completeCode,
            language_id: languageId,
            stdin: testcase.input,
            expected_output: testcase.output
        }));


        const submitResult = await submitBatch(submissions);
        // console.log(submitResult);

        const resultToken = submitResult.map((value)=> value.token);

        // ["db54881d-bcf5-4c7b-a2e3-d33fe7e25de7","ecc52a9b-ea80-4a00-ad50-4ab6cc3bb2a1","1b35ec3b-5776-48ef-b646-d5522bdeb2cc"]
        
       const testResult = await submitToken(resultToken);


       for(const test of testResult){
        if(test.status_id!=3){
          console.log("Failed Test Case:");
         console.log(test.status_id);
         return res.status(400).send("Test case failed for reference solution in "+language);
        }
       }

      }

   console.log("All reference solutions passed the visible test cases");
      // We can store it in our DB

    const userProblem =  await Problem.create({
        ...req.body,
        problemCreator : req.result._id
      });
      
      res.status(201).send("Problem Saved Successfully");
    }
    catch(err){
        res.status(400).send("Error: "+err);
    }
}

const updateProblem = async (req,res)=>{
    const id = req.params.id;
    const {title,description,difficulty,tags,visibleTestCases,hiddenTestCases,startCode,referenceSolutions}= req.body;
    try{
       if(!id) {
        res.status(400).send("Problem ID is required");
       }
       const DsaProblem = await Problem.findById(id);
        if(!DsaProblem){
            return res.status(404).send("Problem not found");
        }
       for(const {language,completeCode} of referenceSolutions){
         

        // source_code:
        // language_id:
        // stdin: 
        // expectedOutput:

        const languageId = getLanguageById(language);
          
        // I am creating Batch submission
        const submissions = visibleTestCases.map((testcase)=>({
            source_code:completeCode,
            language_id: languageId,
            stdin: testcase.input,
            expected_output: testcase.output
        }));


        const submitResult = await submitBatch(submissions);
        // console.log(submitResult);

        const resultToken = submitResult.map((value)=> value.token);

        // ["db54881d-bcf5-4c7b-a2e3-d33fe7e25de7","ecc52a9b-ea80-4a00-ad50-4ab6cc3bb2a1","1b35ec3b-5776-48ef-b646-d5522bdeb2cc"]
        
       const testResult = await submitToken(resultToken);


       for(const test of testResult){
        if(test.status_id!=3){
         console.log(test.status_id);
         return res.status(400).send("Error Occured");
        }
       }

      }

      // We can store it in our DB

      const newProblem = await Problem.findByIdAndUpdate(id,{...req.body},{runValidators:true ,new:true});
      res.status(200).send(newProblem);
    }
    catch(err){
        res.status(400).send("Error: "+err);
    }


  }

const deleteProblem = async (req,res)=>{
    const id= req.params.id;
    try{
      if(!id){
        return res.status(400).send("Problem ID is required");
      }
      const deleteProblem= await Problem.findByIdAndDelete(id);
      if(!deleteProblem){
        return res.status(404).send("Problem not found");
      }
      if(!deleteProblem){
        return res.status(404).send("Problem not found");
      }
      res.status(200).send("Problem deleted successfully");
    }
    catch(err){
      res.status(400).send("Error:"+err);
    }
}

const getProblemById= async (req,res)=>{

  const {id}=req.params.id;
  try{
    if(!id){
      return res.status(400).send("Problem ID is required");
    }
    const problem= await Problem.findById(id).select('tittle description difficulty tags visibleTestCases startCode');
    if(!problem){
      return res.status(404).send("Problem not found");
    }
    res.status(200).send(problem);
  }
  catch(err){
    res.status(400).send("Error: "+err);
  }
}

const getAllProblems= async (req,res)=>{
  try{
    const problem= await Problem.find().select('_id title  difficulty tags');
    if(problem.length===0){
      return res.status(404).send("Problem not found");
    }
    res.status(200).send(problem);
  }
  catch(err){
    res.status(400).send("Error: "+err);
  }
}

const solvedProblems=async(req,res)=>{
  try{
    const userId=req.result._id;
    const user = await User.findById(userId).populate({path:"problemSolved",select:"_id tittle difficulty tags"});
    res.status(200).send(user);

  }
  catch(err)
  {
    res.status(500).send("Server Error")
  }
}
  
// module.exports = createProblem;

module.exports = {createProblem,updateProblem,deleteProblem,getProblemById,getAllProblems,solvedProblems};


// const submissions = [
//     {
//       "language_id": 46,
//       "source_code": "echo hello from Bash",
//       stdin:23,
//       expected_output:43,
//     },
//     {
//       "language_id": 123456789,
//       "source_code": "print(\"hello from Python\")"
//     },
//     {
//       "language_id": 72,
//       "source_code": ""
//     }
//   ]