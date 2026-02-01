import BookModel from "../Model/bookModel.js";

export const createBookController=async(req,res)=>{ 
    try{
        const {title, author, genre, published_year, isbn}=req.body;
        const id=await BookModel.createBookModel({title, author, genre, published_year, isbn});
        res.status(201).json({message:"Book created successfully", bookId:id});
    }catch (error) {
        res.status(500).json({error:error.message});
    }
}
export const getBookByIdController=async(req,res)=>{
    try{
        const {id}=req.params;
        const book=await BookModel.getBookByIdModel(id);
        if(!book){
            return res.status(404).json({message:"Book not found"});
        }
        else
        {
            res.status(200).json({book});
        }
    }catch (error) {
        res.status(500).json({error:error.message});
    }
}
export const updateBookController=async(req,res)=>{
    try{
        const {id}=req.params;
        const {title, author, genre, published_year, isbn}=req.body;
        const affect=await BookModel.updateBookModel(id, {title, author, genre, published_year, isbn});   
        if(!affect){
            return res.status(404).json({message:"Book not found"});
        }
        else{
            res.status(200).json({message:"Book updated successfully"});
        }
    }catch (error) {
        res.status(500).json({error:error.message});
    }
}   

export const deleteBookController=async(req,res)=>{
    try{
        const {id}=req.params;
        const affect=await BookModel.deleteBookModel(id);
        if(!affect){    
            res.status(404).json({message:"Book not found"});
        }
        else{
            res.status(200).json({message:"Book deleted successfully"});    
        }
    }catch (error) {
        res.status(500).json({error:error.message});
    }
}
