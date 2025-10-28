const User = require("../models/user")

async function handleGetUser(req, res) {
    const allDbUsers = await User.find({})
    return res.json(allDbUsers);
}
async function handleGetUserById(req, res) {
    const user = await User.findById(req.params.id);
    return res.json(user);
}
async function handleCreateUser(req, res) {
    //Create New User
    const body = req.body;//Whatever data frontend send its in this body 
    if (
        !body ||
        !body.first_name ||
        !body.email ||
        !body.gender ||
        !body.job_title
    ) {
        res.status(400)
        return res.json({ msg: "All fields are Required ...(Last Name is Optional)" })
    }

    const result = await User.create({
        firstName: body.first_name,
        lastName: body.last_name,
        email: body.email,
        gender: body.gender,
        jobTitle: body.job_title
    })
    console.log('result', result);

    return res.status(201).json({ msg: "success", id: result._id });
}
async function handleUpdateUserById(req, res) {
    //Edit User
    //await User.findByIdAndUpdate(...)
    return res.json({ status: "pending" })
}
async function handleDeleteUserById(req, res) {
    //Delete User
    //await User.findByIdAndDelete(...)
    return res.json({ status: "pending" })
}
module.exports = {
    handleGetUser,
    handleGetUserById,
    handleCreateUser,
    handleUpdateUserById,
    handleDeleteUserById,
}