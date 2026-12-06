import express from 'express'
import auth_Router from './routes/auth_routes.ts'
const app : express.Express = express()

app.use(express.json())
app.use('/auth',auth_Router)
app.use('/uploads',express.static('./uploads'))
app.listen(3000,(_)=>{
    console.log('http://localhost:3000')
})