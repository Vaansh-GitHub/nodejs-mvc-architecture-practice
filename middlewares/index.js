const fs = require('fs')
function logReqRes(fileName)
{
     return(
        (req,res,next)=>{
            fs.appendFile(fileName, `\nNew Request at Time ${Date.now()} with IP ${req.ip} and Method ${req.method} at path ${req.url}`, (err, data) => { 
                next();// Call the next middleware in the stack
            })
        })
}

module.exports={
    logReqRes,
}