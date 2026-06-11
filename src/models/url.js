import mongoose from 'mongoose'

const urlSchema = new mongoose.Schema({
    code:{
        type:String,
        required:true,
        unique:true,
        trim:true,
    },
    originalUrl:{
        type:String,
        required:true,
    },
    clicks:{
        type:Number,
        default:0
    },
    createdAt:{
     type:Date,
     default:Date.now
    }
})

export default mongoose.model('Url',urlSchema)