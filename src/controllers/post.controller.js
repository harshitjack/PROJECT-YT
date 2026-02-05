const postModel= require('../models/post.model')
const uploadFile = require('../services/imagekit.service')


async function createPostController(req,res){
console.log(req.file)
    const result= await uploadFile(req.file.buffer)

const newPost= await postModel.create({
    iamge:result.url,
    caption:req.body.caption
})
return res.status(201).json({
    message:"Post created successfully",
    newPost
})

}
  async function getPostController(req,res){

    const posts = await postModel.find()
    return res.status(200).json({
        message:"Posts fetched successfully",
        posts
    })
  }


 
module.exports={
    createPostController,
    getPostController
}
