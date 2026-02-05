const mongoose = require('mongoose')

async function connectDB(){
    mongoose.connect(process.env.MONGODB_URI,{

    }).then(()=>{
        console.log('connected to db')
    }).catch((err)=>{   
        console.log('error connecting to db:', error)
    })
}


module.exports = connectDB