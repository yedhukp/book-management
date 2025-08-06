const { json } = require('express')
const Book = require('../model/bookmodel')



//---------- create book ---------------//
const createBook = async (req,res)=>{
    const { title , description , year } = req.body
    

    try {
        const newbook = new Book({
            title,
            description,
            year,
            owner:req.user._id
        })

        await newbook.save()
        res.redirect('/book')
    } catch (error) {
        console.error("error saving book",error)
        res.status(500).json({msg:"server error"})
    }
}

//---------get all books ---------//
const getbooks = async (req,res)=>{
    try {
        const books = await Book.find().populate('owner','name')
        res.status(200).json(books)
    } catch (error) {
         console.error(err)
        res.status(500).send('server eror')
    }
}

//---------- get book by id -----------//
const getbookbyId = async (req,res)=>{
    try {
        const book =await Book.findById(req.params.id)
        if (!book) {
            return res.status(404).json({msg:"book not found"})
             
        }
        
    } catch (error) {
        console.error(err)
        res.status(500).send('server eror')
    }
}

//----------- get my book -------------//

const getmybook = async(req,res)=>{
    try {
        const mybook = await book.find({owner:req.user._id})
        res.status(200).json(mybook)
    } catch (error) {
        console.error(error)
        res.status(500).json({msg:"server error"})
    }
}

//------------ update book ------------//

const updatebook = async(req,res)=>{
    const {title , description , year} =req.body
    let update =  await Book.findByIdAndUpdate(req.params.id,{title , description , year},{new:true})
    if (!post) {
        res.status(403).json({msg:"book not found"})
    }
    res.status(201).json({msg:"book updated"})
}

//---------- delete book ----------//

const deletebook =async(req,res)=>{
    await Book.findByIdAndDelete(req.params.id)
    res.status(201).json({msg:"post deletd"})
}
module.exports={createBook,getbooks,getbookbyId,getmybook,updatebook,deletebook}