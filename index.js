// console.log('hi, Om chavan');
require('dotenv').config()
const express = require('express');
// import express from "express"

const app = express();
// const port = 3000; //added to .env file

app.get('/',(request,response) => {
    response.send('Hello there...')
})

app.get('/om',(request,response) => {
    response.send('omchavan123')
})

app.get('/login',(request,response) => {
    response.send('<h1>Please login...</h1>')
})

// app.listen(port,() => {
//     console.log(`Example app listening on port ${port}`);
// })

app.listen(process.env.PORT,() => {
    console.log(`Example app listening on port ${port}`);
})