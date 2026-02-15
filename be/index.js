import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv'
import { paymentRouter } from './routes/payment.js';

dotenv.config()

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health' , (req, res)=>{
  res.send("Server is healthy")
})

app.use('/api', paymentRouter)

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
})