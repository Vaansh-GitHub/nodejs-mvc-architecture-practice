const express = require("express")
const {connectMongoDb}=require("./connection")//Also remember if you importing modules using destructuring then it should also be exported as destructuring the way you export the same way must be used in importing
const {router: userRouter} = require("./routes/user")//Also remember what ever export you are doing the names must be written same in the imports also or use the syntax as shown for using different names
const {logReqRes}=require("./middlewares")//If i dont write index.js its fine as the compiler will by default find index.js then
const app = express();

//Connection
// mongoose.connect("mongodb://127.0.0.1:27017/express-server-example")
connectMongoDb("mongodb://127.0.0.1:27017/express-server-example")

//Middleware - Plugin
app.use(express.urlencoded({ extended: false }))
app.use(logReqRes("log.txt"))

//Routes
app.use("/api/user",userRouter)//whenever a request comes on /user use userRouter

app.listen(8000, () => { console.log('Server Started'); })