import express, { type Request, type Response } from 'express'
import cors from 'cors'
import { userRoute } from './app/model/user/user.route.js';
import { categoryRoute } from './app/model/category/category.routes.js';
import { designRoute } from './app/model/design/design.routes.js';
import { pricingPlanRouter } from './app/model/pricingPlan/pricingPlan.routes.js';
import { purchaseRoute } from './app/model/purchase/purchase.routes.js';
import { reviewRouter } from './app/model/reviews/review.routes.js';
const app = express()

// Middlewares
app.use(cors());
app.use(express.json());


app.use('/api/users',userRoute)
app.use('/api/categorys',categoryRoute)
app.use('/api/designs', designRoute)
app.use('/api/pricingPlans',pricingPlanRouter)
app.use('/api/purchases',purchaseRoute)
app.use('/api/reviews', reviewRouter)


app.get('/', (req:Request, res:Response) => {
  res.send('Hello World!')
})

export default app;


