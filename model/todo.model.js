import mongoose, { Schema } from "mongoose";

const todoSchema = new Schema({
    title: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    completed: {
        type: Boolean,
        default: false
    }
},
    {
        timestamps: true
    })

export default mongoose.model('Todo', todoSchema);