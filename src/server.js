import express from 'express'
import 'dotenv/config';
import connectDb from './db/index.js';
import urlRoutes from './routes/urlRoutes.js';


const app=express();
const PORT= process.env.PORT || 8000
connectDb()
app.use(express.json())
app.use('/',urlRoutes)
app.listen(PORT,()=>{
console.log(`SERVER RUNNING ON PORT ${PORT}`)
})