
const express = require('express')
const dotenv = require('dotenv')
dotenv.config()
const db = require('./db')

const app = express()
app.use(express.json())

app.get("/users", async (req, res) => {
   const sql = "SELECT user_id, name, email, phone, designation, role, status FROM users"
 const [rows] = await db.execute(sql)
    res.json(rows)
})
// get user by id
app.get("/users/:userid", async (req, res) => {
 const sql = "SELECT user_id, name, email, phone, designation, role, status FROM users WHERE user_id=?"
const [rows] = await db.execute(sql, [req.params.userid])
 if(rows[0])
     res.json(rows[0])
    else
   res.json("User Not Found")
})

// display user by email
app.get("/users/email/:email", async (req, res) => {
 const sql = "SELECT user_id, name, email, phone, designation, role, status FROM users WHERE email=?"
 const [rows] = await db.execute(sql, [req.params.email])
   if(rows[0])
        res.json(rows[0])
    else    res.json("User Not Found")
})

// inserting user
app.post("/users", async (req, res) => {
 const sql = "INSERT INTO users (name, email, password, phone, designation, role) VALUES (?, ?, ?, ?, ?, ?)"
const {name, email, password, phone, designation, role} = req.body
 const [result] = await db.execute(sql, [name, email, password, phone, designation, role])
 if(result.affectedRows === 1)
      res.json("User Saved")
    else
        res.json("User Not Saved")
})

// upodaitng users 
app.put("/users/:userid", async (req, res) => {
    const sql = "UPDATE users SET name=?, phone=?, designation=? WHERE user_id=?"
 const {name, phone, designation} = req.body
const [result] = await db.execute(sql, [name, phone, designation, req.params.userid])
    if(result.affectedRows === 1)
        res.json("User Updated")
    else
        res.json("User Not Updated")
})

// update statusss
app.patch("/users/:userid/changestatus/:status", async (req, res) => {
 const sql = "UPDATE users SET status=? WHERE user_id=?"
    const [result] = await db.execute(sql, [req.params.status, req.params.userid])
if(result.affectedRows === 1)
        res.json("User Status Updated")
    else
 res.json("User Status Not Updated")
})


app.delete("/users/:userid", async (req, res) => {
 const sql = "DELETE FROM users WHERE user_id=?"
    const [result] = await db.execute(sql, [req.params.userid])
 if(result.affectedRows === 1)
     res.json("User Deleted")
    else
        res.json("User Not Deleted")
})
app.listen(process.env.PORT, (err) => {
    console.log(`server started at port ${process.env.PORT}`)
})
