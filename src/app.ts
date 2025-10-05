import express, { type Request, type Response } from 'express'
import cors from 'cors'
import { userRoute } from './app/model/user/user.route.js';
import { categoryRoute } from './app/model/category/category.routes.js';
const app = express()

// Middlewares
app.use(cors());
app.use(express.json());


app.use('/api/users',userRoute)
app.use('/api/categorys',categoryRoute)


app.get('/', (req:Request, res:Response) => {
  res.send('Hello World!')
})

export default app;


