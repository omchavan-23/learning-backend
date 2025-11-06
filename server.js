//step1 :create a folder and open in vscode
//step2: in cmd npm init -y
//step3: npm i express
//step4:create server.js


//server instantiated
const express = require('express');
const app = express();

// activate the server on port 3000
app.listen(3000, ()=>{
    console.log('server started at port no: 3000');
})

// Routes
app.get('/', (request,response) => {
    response.send('hi, my name is Om Chavan...');
})

app.post('/api/cars',(request,response) => {
    const {name, brand} = request.body;
    console.log(name);
    console.log(brand);
    response.send('car submited sussfully...');
})