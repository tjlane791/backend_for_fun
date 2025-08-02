const express = require("express") ; 
const cors = require("cors") ; 

const app = express() ; 
app.use(express.json()) ; // middlware nya 
app.use(cors()) ; 
app.post("/login" , (req , res) => { 
    if(req.body.username === "admin" && req.body.password === "admin"){ 
        res.status(200).json({ 
            message : "login berhasil" , 
        })
    } else { 
        res.status(401).json({  
            message : "login gagal" , 
        })
    }
})


app.listen(3000 , () => { 
    console.log("server berjalan di port 3000")
})

// buat endpoint get buat login 


// kita buat functin buat fetch nya 

