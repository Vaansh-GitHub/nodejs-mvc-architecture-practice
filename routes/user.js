const express = require("express")
const {handleGetUser,
    handleGetUserById,
    handleCreateUser,
    handleUpdateUserById,
    handleDeleteUserById,}=require("../controllers/user")
const router=express.Router();

router.route("/")
    .get(handleGetUser)
    .post(handleCreateUser)

router.route("/:id")
    .get(handleGetUserById)
    .patch(handleUpdateUserById)
    .delete(handleDeleteUserById)

module.exports={
    router,
}