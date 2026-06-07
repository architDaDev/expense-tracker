import mongoose from 'mongoose'


const userSchema = new mongoose.Schema({
  name:{
    type: String,
    required: true
  },
  amount:{
    type: Number,
    required: true
  },
  category:{
    type: String,
    enum: ['food', 'rent', 'travel', 'subscription', 'maintenance', 'other'],
    required: true
  },
  date:{
    type: Date,
    default: Date.now,

  },
  description:{
    type: String,
  },
  user:{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {timestamps: true});

export default mongoose.model('expense', userSchema)