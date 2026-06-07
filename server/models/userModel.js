import mongoose, { Mongoose } from 'mongoose';



const authSchema = new mongoose.Schema({
  email:{
    type: String,
    unique: true,
    required: true,
  },
  password:{
    type: String,
    required: true,
  },
  name:{
    type: String,
    required: true,
  },
  mobile:{
    type: Number,
    unique: true,
    required: true,
  }
}, {timestamps: true})

export default mongoose.model('User', authSchema)