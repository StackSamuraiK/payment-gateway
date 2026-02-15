'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';

interface PayloadProps{
  courseId : string,
  amount : number
}

const BACKEND_URL = 'http://localhost:3000'

export default function Home() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const loadScript = (src:string) =>{
    return new Promise((resolve)=>{
          const script = document.createElement('script')
          script.src = src
          script.onload = () =>{
            resolve(true)
          }
          script.onerror= ()=>{
            resolve(false)
          }
          document.body.appendChild(script)
    })
  }

  const onPayment = async(amount:number, itemName:string) =>{
    try{
      const payload:PayloadProps = {
        courseId: "abc-react",
        amount: amount
      }

      const res = await axios.post(`${BACKEND_URL}/api/create-order` ,payload)
      const data = res.data

      const paymentObject = new (window as any).Razorpay({
        key:'rzp_test_SGWsblFMxzV0GZ',
        order_id: data.order.id,
        ...data,
        handler: function(response:any){
          console.log(response)

          const payload2 = {
            order_id: response.razorpay_order_id,
            payemnt_id: response.razorpay_payment_id,
            signature: response.razorpay_signature,
          }

          axios.post(`${BACKEND_URL}/api/verify-payment`, payload2).then((response)=>{
            console.log(response)
            if(response.data.success===true){
              alert("payment successful")
            } else {
              alert("payment failed")
            }
          })
        }
      })
                paymentObject.open()
    } catch(err){
      console.log(err)
    }
  }

  useEffect(()=>{
    loadScript('https://checkout.razorpay.com/v1/checkout.js')
  }, [])
  const products = [
    {
      id: 1,
      name: 'Zenith Pro',
      category: 'Premium Audio',
      price: '$299',
      description: 'Crystal-clear sound with adaptive noise cancellation. Experience music the way it was meant to be heard.',
      color: '#FF6B6B',
      accent: '#C92A2A'
    },
    {
      id: 2,
      name: 'Nova Smart Watch',
      category: 'Wearable Tech',
      price: '$449',
      description: 'Your health companion with advanced biometric tracking. Stay connected, stay healthy.',
      color: '#4ECDC4',
      accent: '#087F5B'
    },
    {
      id: 3,
      name: 'Flux Keyboard',
      category: 'Mechanical',
      price: '$189',
      description: 'Tactile perfection with hot-swappable switches. Type faster, code better, game harder.',
      color: '#FFD93D',
      accent: '#F08C00'
    },
    {
      id: 4,
      name: 'Aether Camera',
      category: 'Photography',
      price: '$1,299',
      description: 'Mirrorless excellence meets computational photography. Capture moments, create memories.',
      color: '#A78BFA',
      accent: '#6D28D9'
    },
    {
      id: 5,
      name: 'Pulse Fitness Band',
      category: 'Wellness',
      price: '$129',
      description: 'Track every movement, every heartbeat. Your personal trainer on your wrist.',
      color: '#34D399',
      accent: '#059669'
    },
    {
      id: 6,
      name: 'Echo Buds Pro',
      category: 'Audio',
      price: '$179',
      description: 'True wireless freedom with spatial audio. Immerse yourself in every note.',
      color: '#F472B6',
      accent: '#BE185D'
    }
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-20 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 -right-20 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 px-6 py-8 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-linear-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center transform rotate-12 hover:rotate-0 transition-transform duration-300">
            <span className="text-white font-bold text-xl">T</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            TechVault
          </h1>
        </div>
        <button className="px-6 py-2 bg-white/10 backdrop-blur-sm text-white rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 text-sm font-medium">
          View Cart
        </button>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-12 pb-20">
        <div className="text-center space-y-6 animate-fade-in">
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-tight">
            Premium Tech,
            <br />
            <span className="bg-linear-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              Extraordinary Value
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Discover cutting-edge technology designed for those who demand excellence
          </p>
        </div>

        {/* Product Grid */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="group relative"
              style={{
                animationDelay: `${index * 100}ms`
              }}
              onMouseEnter={() => setHoveredCard(product.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Card glow effect */}
              <div 
                className="absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"
                style={{
                  background: `linear-gradient(135deg, ${product.color}, ${product.accent})`
                }}
              />
              
              {/* Card */}
              <div className="relative bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 transition-all duration-500 hover:-translate-y-2 animate-slide-up">
                {/* Category badge */}
                <div className="inline-block mb-4">
                  <span 
                    className="text-xs font-semibold px-3 py-1 rounded-full"
                    style={{
                      backgroundColor: `${product.color}20`,
                      color: product.color
                    }}
                  >
                    {product.category}
                  </span>
                </div>

                {/* Product image placeholder */}
                <div 
                  className="w-full h-48 rounded-xl mb-6 flex items-center justify-center overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${product.color}20, ${product.accent}20)`
                  }}
                >
                  <div 
                    className="w-32 h-32 rounded-full transition-transform duration-500 group-hover:scale-110"
                    style={{
                      background: `linear-gradient(135deg, ${product.color}, ${product.accent})`,
                      opacity: 0.6
                    }}
                  />
                </div>

                {/* Product info */}
                <h3 className="text-2xl font-bold text-white mb-2">
                  {product.name}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Price and button */}
                <div className="flex items-center justify-between">
                  <div className="text-3xl font-bold text-white">
                    {product.price}
                  </div>
                  <button
                    onClick={() => onPayment(Number(product.price.replace(/[^0-9]/g, '')), product.name)}
                    className="px-6 py-3 rounded-xl font-semibold text-white transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg"
                    style={{
                      background: hoveredCard === product.id
                        ? `linear-gradient(135deg, ${product.color}, ${product.accent})`
                        : `${product.color}`,
                      boxShadow: hoveredCard === product.id
                        ? `0 10px 40px ${product.color}40`
                        : 'none'
                    }}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 max-w-7xl mx-auto px-6 py-12 border-t border-slate-800 mt-20">
        <div className="text-center text-slate-500 text-sm">
          <p>© 2024 TechVault. Demo site for showcase purposes.</p>
        </div>
      </footer>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -30px) scale(1.1); }
        }

        @keyframes float-delayed {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-30px, 30px) scale(1.1); }
        }

        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.1); }
        }

        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-float {
          animation: float 20s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 20s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 15s ease-in-out infinite;
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
          opacity: 0;
        }

        * {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
      `}</style>
    </div>
  );
}