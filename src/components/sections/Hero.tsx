'use client'

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Sparkles, Leaf, Star, CheckCircle, ArrowRight, Heart, Zap, Shield, Gem, Circle } from 'lucide-react';
import { useEffect, useRef } from 'react';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      let animationFrameId: number;
      
      const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };
      
      resizeCanvas();
      window.addEventListener('resize', resizeCanvas);
      
      interface Particle {
        x: number;
        y: number;
        size: number;
        speedX: number;
        speedY: number;
        color: string;
      }
      
      const particles: Particle[] = [];
      const particleCount = 40;
      
      class Particle {
        constructor() {
          this.x = Math.random() * canvas.width;
          this.y = Math.random() * canvas.height;
          this.size = Math.random() * 2 + 1;
          this.speedX = Math.random() * 0.5 - 0.25;
          this.speedY = Math.random() * 0.5 - 0.25;
          this.color = `hsla(210, 50%, 90%, ${Math.random() * 0.4 + 0.2})`;
        }
        
        update() {
          this.x += this.speedX;
          this.y += this.speedY;
          
          if (this.x > canvas.width || this.x < 0) {
            this.speedX = -this.speedX;
          }
          if (this.y > canvas.height || this.y < 0) {
            this.speedY = -this.speedY;
          }
        }
        
        draw() {
          if (!ctx) return;
          ctx.fillStyle = this.color;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      
      const init = () => {
        for (let i = 0; i < particleCount; i++) {
          particles.push(new Particle());
        }
      };
      
      const animate = () => {
        if (!ctx) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < particles.length; i++) {
          particles[i].update();
          particles[i].draw();
        }
        
        // Connect particles with lines
        for (let i = 0; i < particles.length; i++) {
          for (let j = i; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 100) {
              ctx.beginPath();
              ctx.strokeStyle = `hsla(210, 30%, 90%, ${0.1 - distance/1000})`;
              ctx.lineWidth = 0.3;
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
            }
          }
        }
        
        animationFrameId = requestAnimationFrame(animate);
      };
      
      init();
      animate();
      
      return () => {
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener('resize', resizeCanvas);
      };
    }
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-white via-rose-50/30 to-blue-50/30">
      {/* Subtle animated canvas background */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full opacity-20"
      />
      
      {/* Soft gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-rose-100/40 to-pink-100/40 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow"></div>
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-gradient-to-r from-blue-100/40 to-cyan-100/40 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-medium"></div>
      <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-gradient-to-r from-violet-100/30 to-purple-100/30 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-fast"></div>
      
      {/* Geometric shapes */}
      <div className="absolute top-20 left-40 w-40 h-40 border border-rose-200/30 rotate-45 animate-rotate-slow"></div>
      <div className="absolute bottom-40 right-40 w-32 h-32 border border-blue-200/30 rotate-12 animate-rotate-medium"></div>
      
      {/* Floating particles */}
      {[...Array(12)].map((_, i) => (
        <div 
          key={i}
          className="absolute w-1.5 h-1.5 bg-rose-200/50 rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animation: `float ${15 + Math.random() * 10}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 5}s`
          }}
        />
      ))}
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content section */}
          <div className="relative z-10">
            {/* Premium badge */}
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 mb-8 border border-rose-200 shadow-sm">
              <Gem className="w-4 h-4 text-rose-400" />
              <span className="text-sm font-medium text-rose-600">Premium Skincare Collection</span>
            </div>
            
            <div className="flex items-center gap-3 mb-6">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-sm font-medium text-slate-600">Rated 4.9/5 by 2,500+ skincare enthusiasts</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-headline font-bold tracking-tight text-slate-900 mb-6">
              <span className="block bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">Luminea</span>
              <span className="block bg-gradient-to-r from-rose-500 to-rose-700 bg-clip-text text-transparent mt-4 relative">
                Unveil Your Natural Glow
                <Sparkles className="absolute -top-4 -right-8 w-8 h-8 text-amber-400 animate-pulse" />
              </span>
            </h1>
            
            <p className="text-xl text-slate-600 mb-10 max-w-lg leading-relaxed">
              Experience the future of skincare with our dermatologist-approved formulas, crafted with bioactive ingredients and cutting-edge technology for transformative results.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 mb-12">
              <Button asChild size="lg" className="rounded-full px-10 py-7 text-lg bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 shadow-lg hover:shadow-rose-200 transition-all duration-300 group relative overflow-hidden">
                <Link href="/products" className="flex items-center gap-2 relative z-10 text-white">
                  <span className="relative z-10">Shop Collection</span>
                  <Sparkles className="w-5 h-5 group-hover:animate-ping" />
                  <div className="absolute inset-0 bg-gradient-to-r from-rose-400 to-rose-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </Link>
              </Button>
              
              <Button asChild variant="outline" size="lg" className="rounded-full px-10 py-7 text-lg border-2 border-slate-300 hover:border-rose-300 hover:bg-rose-50/50 transition-all duration-300 group">
                <Link href="/about" className="flex items-center gap-2 text-slate-700 group-hover:text-rose-600">
                  <span>Discover Technology</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-14">
              {[
                { 
                  icon: <Leaf className="w-6 h-6 text-emerald-500" />, 
                  text: "Bioactive Botanicals",
                  desc: "98% naturally derived"
                },
                { 
                  icon: <Shield className="w-6 h-6 text-blue-500" />, 
                  text: "Clinical Efficacy",
                  desc: "Dermatologist tested"
                },
                { 
                  icon: <Zap className="w-6 h-6 text-amber-500" />, 
                  text: "Visible Transformation",
                  desc: "Results in 14 days"
                }
              ].map((item, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-sm rounded-xl p-5 border border-slate-100 shadow-sm hover:border-rose-200/70 transition-all duration-300 group">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-slate-100/70 rounded-lg group-hover:bg-rose-100/50 transition-colors">
                      {item.icon}
                    </div>
                    <span className="font-semibold text-slate-800 group-hover:text-rose-700 transition-colors">{item.text}</span>
                  </div>
                  <p className="text-sm text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Image section */}
          <div className="relative">
            <div className="relative z-10 flex justify-center lg:justify-end">
              <div className="relative w-96 h-96 rounded-3xl overflow-hidden shadow-xl shadow-rose-100 border-8 border-white group">
                <Image
                  src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1080"
                  alt="Luminea luxury skincare product"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  priority
                />
                
                {/* Product glow effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-rose-100/10 pointer-events-none"></div>
                
                {/* Floating label */}
                <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm rounded-full py-2 px-4 shadow-md flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-rose-500" />
                  <span className="text-sm font-medium text-slate-800">Bestseller</span>
                </div>

                {/* Product details floating card */}
                <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-md border border-slate-100 max-w-xs">
                  <h3 className="font-semibold text-slate-900 mb-1">Luminea Serum</h3>
                  <p className="text-sm text-slate-600 mb-2">With hyaluronic acid & vitamin C</p>
                  <div className="flex items-center justify-between">
                    <span className="text-rose-600 font-bold">$89.00</span>
                    <div className="flex items-center">
                      <Heart className="w-4 h-4 text-rose-400" />
                      <span className="text-xs text-slate-500 ml-1">2.4k</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Orbital elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-120 h-120 border border-rose-200/30 rounded-full animate-spin-slow"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-140 h-140 border border-rose-100/30 rounded-full animate-spin-medium"></div>
            
            {/* Floating elements */}
            <div className="absolute top-20 -left-4 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-rose-100 animate-float">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-rose-100/50 rounded-full flex items-center justify-center border border-rose-200/30">
                  <Leaf className="w-6 h-6 text-rose-500" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-rose-700">98% Natural</p>
                  <p className="text-xs text-slate-500">Ingredients</p>
                </div>
              </div>
            </div>
            
            <div className="absolute bottom-28 -right-4 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-blue-100 animate-float animation-delay-2000">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100/50 rounded-full flex items-center justify-center border border-blue-200/30">
                  <Star className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-blue-700">4.9 Rating</p>
                  <p className="text-xs text-slate-500">2.5k+ Reviews</p>
                </div>
              </div>
            </div>

            {/* Glowing dots */}
            <div className="absolute top-12 right-20 w-3 h-3 bg-rose-300 rounded-full shadow-lg shadow-rose-300/50 animate-pulse"></div>
            <div className="absolute bottom-20 left-16 w-2.5 h-2.5 bg-blue-300 rounded-full shadow-lg shadow-blue-300/50 animate-pulse animation-delay-2000"></div>
          </div>
        </div>
      </div>
      
      {/* Animated scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center">
        <span className="text-sm text-slate-500 mb-2">Scroll to explore</span>
        <div className="w-6 h-10 border-2 border-slate-300 rounded-full flex justify-center p-1">
          <div className="w-2 h-2 bg-rose-400 rounded-full animate-bounce"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        @keyframes float {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(3deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.4; }
        }
        @keyframes pulse-medium {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 0.3; }
        }
        @keyframes pulse-fast {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.25; }
        }
        @keyframes rotate-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes rotate-medium {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        @keyframes spin-slow {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes spin-medium {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(-360deg); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }
        .animate-pulse-medium {
          animation: pulse-medium 6s ease-in-out infinite;
        }
        .animate-pulse-fast {
          animation: pulse-fast 4s ease-in-out infinite;
        }
        .animate-rotate-slow {
          animation: rotate-slow 25s linear infinite;
        }
        .animate-rotate-medium {
          animation: rotate-medium 20s linear infinite;
        }
        .animate-spin-slow {
          animation: spin-slow 30s linear infinite;
        }
        .animate-spin-medium {
          animation: spin-medium 25s linear infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .w-120 {
          width: 30rem;
        }
        .h-120 {
          height: 30rem;
        }
        .w-140 {
          width: 35rem;
        }
        .h-140 {
          height: 35rem;
        }
      `}</style>
    </section>
  );
}