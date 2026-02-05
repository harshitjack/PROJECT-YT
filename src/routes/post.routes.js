
const express = require('express')
const router=express.Router()
const { createPostController } = require('../controllers/post.controller')
const multer = require('multer')
const upload = multer({storage:multer.memoryStorage() })



router.post('/createpost', 
     upload.single('Image')
     ,createPostController)





 router.get('/getposts',getPostController)







module.exports=router;
