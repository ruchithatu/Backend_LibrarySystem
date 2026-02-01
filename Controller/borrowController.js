import BorrowModel from "../Model/borrowModel.js";

export const createBorrowController=async(req,res)=>{ 
    try{
        const {user_id, book_id, borrow_date, return_date}=req.body;
        const id=await BorrowModel.createBorrowModel({user_id, book_id, borrow_date, return_date});
        res.status(201).json({message:"Borrow record created successfully", borrowId:id});
    }catch (error) {
        res.status(500).json({error:error.message});
    }   
}
export const getBorrowByIdController=async(req,res)=>{
    try{
        const {id}=req.params;
        const borrow=await BorrowModel.getBorrowByIdModel(id);
        if(!borrow){
            return res.status(404).json({message:"Borrow record not found"});   
        }
        else
        {
            res.status(200).json({borrow});
        }       
    }catch (error) {
        res.status(500).json({error:error.message});
    }   
}
export const updateBorrowController=async(req,res)=>{
    try{
        const {id}=req.params;
        const {user_id, book_id, borrow_date, return_date}=req.body;
        const affect=await BorrowModel.updateBorrowModel(id, {user_id, book_id, borrow_date, return_date});
        if(!affect){
            return res.status(404).json({message:"Borrow record not found"});
        }
        else{
            res.status(200).json({message:"Borrow record updated successfully"});
        }
    }catch (error) {
        res.status(500).json({error:error.message});
    }
}
export const deleteBorrowController=async(req,res)=>{
    try{
        const {id}=req.params;  
        const affect=await BorrowModel.deleteBorrowModel(id);
        if(!affect){
            res.status(404).json({message:"Borrow record not found"});
        }
        else{
            res.status(200).json({message:"Borrow record deleted successfully"});
        }
    }catch (error) {
        res.status(500).json({error:error.message});
    }
}
export const getBorrowsByUserIdController=async(req,res)=>{
    try{
        const {user_id}=req.params;
        const borrows=await BorrowModel.getBorrowsByUserIdModel(user_id);
        res.status(200).json({borrows});
    }catch (error) {
        res.status(500).json({error:error.message});
    }
}

