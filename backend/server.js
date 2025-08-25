require('dotenv').config()

const express=require('express')
const app=express()
const mongoose=require('mongoose')
const cors=require('cors')
const port=3001
const loginrouter=require('./routes/loginrouter')
const restaurantrouter=require('./routes/restaurantrouter')
const foodrouter=require('./routes/foodrouter')

app.use(express.json())
app.use(cors())
app.use('/routes',loginrouter)
app.use("/restaurants",restaurantrouter);
app.use("/foods",foodrouter)

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log('connected to db')
})
.catch((err)=>console.log(err))

app.use('/auth',require('./routes/loginrouter'))

app.get('/',(req,res)=>{
    res.send('get message')
})

app.post('/',(req,res)=>{
    res.send('post message')
})

app.listen(port,()=>{
    console.log('app running...')
})
