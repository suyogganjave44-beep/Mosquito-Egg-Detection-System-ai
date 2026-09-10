const fs = require('fs');

const content = `import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, User } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../hooks/useAuth';

const ShieldMosquitoLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 120 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="shieldGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#d9f99d" />
        <stop offset="100%" stopColor="#4ade80" />
      </linearGradient>
      <linearGradient id="leafGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#86efac" />
        <stop offset="100%" stopColor="#22c55e" />
      </linearGradient>
    </defs>
    
    {/* Shield Outline */}
    <path d="M60 5 L15 25 V60 C15 90 60 115 60 115 C60 115 105 90 105 60 V25 L60 5Z" stroke="url(#shieldGrad)" strokeWidth="6" strokeLinejoin="round"/>
    
    {/* Inner White Mosquito */}
    <g fill="#ffffff">
      {/* Body */}
      <ellipse cx="60" cy="50" rx="4" ry="16" />
      {/* Head */}
      <circle cx="60" cy="30" r="4" />
      {/* Proboscis */}
      <path d="M60 26 L60 15" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      {/* Antennas */}
      <path d="M58 28 L50 20 M62 28 L70 20" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      {/* Wings */}
      <path d="M57 40 C35 30 20 45 52 50 Z" />
      <path d="M63 40 C85 30 100 45 68 50 Z" />
      <path d="M57 45 C35 40 30 55 54 55 Z" />
      <path d="M63 45 C85 40 90 55 66 55 Z" />
      {/* Legs */}
      <path d="M56 45 L35 55 M56 50 L38 68 M56 55 L45 80" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      <path d="M64 45 L85 55 M64 50 L82 68 M64 55 L75 80" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
    </g>

    {/* Bottom Shield Leaves */}
    <path d="M25 80 C20 60 40 55 55 75 C45 85 25 90 25 80 Z" fill="url(#leafGrad)" />
    <path d="M95 80 C100 60 80 55 65 75 C75 85 95 90 95 80 Z" fill="url(#leafGrad)" />
    {/* Additional leaf details */}
    <path d="M25 80 C25 80 40 75 55 75" stroke="#14532d" strokeWidth="1" />
    <path d="M95 80 C95 80 80 75 65 75" stroke="#14532d" strokeWidth="1" />
  </svg>
);

const LandscapeBackground = () => (
  <div className="absolute inset-0 z-0 overflow-hidden" style={{ background: 'linear-gradient(180deg, #09311c 0%, #0e4428 20%, #469b52 55%, #185a30 100%)' }}>
    
    {/* Center Glow */}
    <div className="absolute top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#6ee7b7] rounded-full blur-[100px] opacity-30"></div>

    {/* Background Mountains */}
    <svg className="absolute bottom-[20%] w-full h-[40%] text-[#1c6439] opacity-80" preserveAspectRatio="none" viewBox="0 0 1000 300" fill="currentColor">
      <path d="M0 300 L0 150 L100 120 L250 200 L400 80 L550 220 L700 100 L850 180 L1000 90 L1000 300 Z" />
    </svg>
    
    {/* City Skyline */}
    <svg className="absolute bottom-[10%] w-full h-[30%] text-[#134928] opacity-90" preserveAspectRatio="none" viewBox="0 0 1000 200" fill="currentColor">
      <path d="M0 200 L0 180 L100 180 L100 150 L150 150 L150 170 L200 170 L200 140 L220 140 L220 160 L300 160 L300 120 L350 120 L350 150 L400 150 L400 80 L440 80 L440 40 L460 40 L460 20 L480 20 L480 10 L500 10 L500 50 L530 50 L530 90 L580 90 L580 130 L650 130 L650 100 L700 100 L700 140 L750 140 L750 110 L800 110 L800 160 L850 160 L850 130 L900 130 L900 170 L1000 170 L1000 200 Z" />
    </svg>

    {/* Midground Hills */}
    <svg className="absolute bottom-0 w-full h-[25%] text-[#0d341c]" preserveAspectRatio="none" viewBox="0 0 1000 300" fill="currentColor">
      <path d="M0 300 L0 100 Q 150 50 300 150 T 700 120 T 1000 180 L1000 300 Z" />
    </svg>
    
    {/* Center Mosquito animated */}
    <motion.div 
      animate={{ y: [0, -10, 0], x: [0, 5, -5, 0] }}
      transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
      className="absolute top-[60%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 text-[#072412] opacity-90"
    >
      <svg viewBox="0 0 100 100" fill="currentColor" style={{ transform: 'rotate(-10deg)' }}>
        <ellipse cx="50" cy="50" rx="5" ry="16" />
        <circle cx="50" cy="30" r="5" />
        <path d="M50 25 L50 10" stroke="currentColor" strokeWidth="2" />
        <path d="M47 38 C20 15 5 35 45 48 Z" />
        <path d="M53 38 C80 15 95 35 55 48 Z" />
        <path d="M47 42 C15 30 15 55 45 52 Z" />
        <path d="M53 42 C85 30 85 55 55 52 Z" />
        <path d="M45 45 L15 65 M45 50 L20 75 M45 55 L30 85" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M55 45 L85 65 M55 50 L80 75 M55 55 L70 85" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M48 65 L45 85" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M52 65 L55 85" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </motion.div>

    {/* Foreground Leaves Left */}
    <svg className="absolute -bottom-8 -left-8 w-64 h-64 text-[#061d0f]" viewBox="0 0 100 100" fill="currentColor">
      <path d="M0 100 C 10 50 40 20 80 10 C 60 40 40 80 0 100 Z" />
      <path d="M0 100 C 0 40 15 5 50 0 C 40 25 20 60 0 100 Z" />
      <path d="M0 100 C 40 70 70 45 100 40 C 80 60 55 85 0 100 Z" />
      <path d="M0 100 C 20 80 40 85 55 95 C 40 100 20 100 0 100 Z" />
    </svg>

    {/* Foreground Leaves Right */}
    <svg className="absolute -bottom-8 -right-8 w-64 h-64 text-[#061d0f] transform scale-x-[-1]" viewBox="0 0 100 100" fill="currentColor">
      <path d="M0 100 C 10 50 40 20 80 10 C 60 40 40 80 0 100 Z" />
      <path d="M0 100 C 0 40 15 5 50 0 C 40 25 20 60 0 100 Z" />
      <path d="M0 100 C 40 70 70 45 100 40 C 80 60 55 85 0 100 Z" />
      <path d="M0 100 C 20 80 40 85 55 95 C 40 100 20 100 0 100 Z" />
    </svg>
  </div>
);

export function SplashScreen() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleGuest = () => {
    login({
      uid: 'guest-' + Date.now(),
      name: 'Guest User',
      email: 'guest@example.com',
      role: 'USER',
      location: 'Pune, Maharashtra'
    });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-between p-6 text-white relative overflow-hidden bg-[#09311c]">
      <LandscapeBackground />
      
      <div className="relative z-10 w-full max-w-md flex flex-col items-center mt-16 md:mt-24">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-4 relative"
        >
          <ShieldMosquitoLogo className="w-40 h-40 drop-shadow-xl" />
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center mb-12"
        >
          <h1 className="text-[2.25rem] leading-tight font-bold mb-2 tracking-tight text-white drop-shadow-lg" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>MosquitoGuard AI</h1>
          <p className="text-[#a7f3d0] text-[1.1rem] font-medium drop-shadow-md tracking-wide">Predict Early. Prevent Early.</p>
        </motion.div>
      </div>

      <div className="relative z-10 w-full max-w-md flex flex-col items-center mb-8 space-y-4">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full space-y-4 px-4"
        >
          <button
            onClick={() => navigate('/login')}
            className="w-full bg-[#22c55e] hover:bg-[#16a34a] text-white py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-colors shadow-[0_0_20px_rgba(34,197,94,0.4)]"
          >
            Get Started
            <ArrowRight className="w-5 h-5" />
          </button>
          
          <button
            onClick={handleGuest}
            className="w-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white py-4 rounded-full font-medium flex items-center justify-center gap-2 transition-colors border border-white/20"
          >
            <User className="w-5 h-5" />
            Continue as Guest
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-6 text-center text-xs text-[#a7f3d0]/60 max-w-xs drop-shadow-md"
        >
          This application provides an estimated environmental risk based on available data. It is not a medical diagnosis.
        </motion.p>
      </div>
    </div>
  );
}
`;

fs.writeFileSync('src/pages/SplashScreen.tsx', content);
