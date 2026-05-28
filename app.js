import express from 'express'
import userRouter from './routes/userRoute.js'
import authRouter from './routes/authRoute.js'
import { jwtMiddleware } from './middlewares/authMiddleware.js'
import profileRouter from './routes/profileRoute.js'

const app = express()
const port = 3000

app.use(express.json())

app.use('/api/login', authRouter)
app.use(jwtMiddleware)
app.use('/api/users', userRouter)
app.use('/api/profile', profileRouter)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
