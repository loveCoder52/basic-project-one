import mongoose, {Schema} from "mongoose";


const userSchema = new Schema({
    username:{
        type: String,
        required: true,
        unique: true,
        trim: true,
        minLength: [3 , "Username must be at least 3 characters long"],
        maxLength: [30, "Username must be at most 30 characters long"],
    },
    // message: {
    //     type: String,
    //     required,
    //     minLength: [10, "Message must be at least 10 words long"],
    //     maxLength: [100, "Message must be at least 10 words long"],
    // }
},{timestamps: true})

export default mongoose.model("User", userSchema);