import { razorpayInstance } from "../razorpay.js";
import express from 'express'
import crypto from 'crypto'

export const paymentRouter = express.Router()

paymentRouter.post('/create-order', async(req, res)=>{
    try{
        const {courseId, amount} = req.body;
        
        if(!amount || amount < 1){
            return res.status(400).json({
                msg: "Amount must be at least ₹1"
            })
        }
        
        const options = {
            amount: amount * 100,
            currency: "INR",
            receipt: `receipt_order_${courseId}`
        }

        const order = await razorpayInstance().orders.create(options);
        
        return res.status(200).json({
            msg:"orderId created successfully",
            order: order,
            course: courseId
        })

    } catch(e){
        console.log("error: " , e)
        return res.status(500).json({
            msg: "Internal Server Error"
        })
    }
})

paymentRouter.post('/verify-payment', async(req, res)=>{
    const {order_id, payemnt_id, signature} = req.body;

    const secret = process.env.RAZORPAY_API_SECRET

    const hmac =  crypto.createHmac('sha256', secret)

    hmac.update(order_id + "|" + payemnt_id)

    const generateSignature = hmac.digest("hex")

    if(generateSignature === signature){
        return res.status(200).json({
            success: true,
            msg:"The payment has been successful"
        })
    } else {
        return res.status(500).json({
            success: false,
            msg:"Payment failed"
        })
    }
})