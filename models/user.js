const {mongoose} = require("mongoose");
//Schema
const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    jobTitle: {
        type: String,
        required: true,
    },
    gender: {
        type: String,
        required: true,
    },
}, { timestamps: true }//This will automatically add createdAt and updatedAt fields to the schema
)

//Creating Model
const User = mongoose.model('user', userSchema); // explicitly naming the collection

module.exports=User;