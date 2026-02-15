import razorpay from 'razorpay'
import dotenv from 'dotenv'

dotenv.config()

export const razorpayInstance = () =>{
    if(!process.env.RAZORPAY_API_KEY){
        console.log("razorpay api key is missing")
    }

    if(!process.env.RAZORPAY_API_SECRET){
        console.log("razorpay api secret is missing")
    }

    return new razorpay({
         key_id:process.env.RAZORPAY_API_KEY,
    key_secret:process.env.RAZORPAY_API_SECRET
    })
}