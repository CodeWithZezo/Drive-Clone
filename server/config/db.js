const mongoose = require('mongoose')

function connnectToDB(){
    mongoose.connect(process.env.MONGO_URI).then(()=>{
        console.log('DB connected')
    })
}


module.exports = connnectToDB