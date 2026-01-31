require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

//Admin panel
app.get(`/admin`, (req, res) =>{ 
    res.send(`<h1>Welcome to Admin panel</h1>`)
})

//LogIn panel
app.get(`/login`, (req, res) =>{
    res.send(`<h1>Welcome to login panel</h1>`)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
