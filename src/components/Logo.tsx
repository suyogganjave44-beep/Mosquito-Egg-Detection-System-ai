import React from 'react';

export const Logo = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg viewBox="0 0 120 120" className={className} xmlns="http://www.w3.org/2000/svg">
    {/* Shield Outline */}
    <path d="M60 15 L25 25 V55 C25 75 60 95 60 95 C60 95 95 75 95 55 V25 L60 15Z" stroke="#348a43" strokeWidth="5" fill="none" strokeLinejoin="round"/>
    
    {/* Outer Leaves Left */}
    <path d="M15 75 C0 60 -5 85 5 95 C15 105 30 85 25 80 Z" fill="#348a43" />
    <path d="M20 55 C-5 45 -5 65 5 75 C15 85 35 65 25 60 Z" fill="#348a43" />
    
    {/* Outer Leaves Right */}
    <path d="M105 75 C120 60 125 85 115 95 C105 105 90 85 95 80 Z" fill="#348a43" />
    <path d="M100 55 C125 45 125 65 115 75 C105 85 85 65 95 60 Z" fill="#348a43" />

    {/* Inner Dark Mosquito */}
    <g fill="#0b2819">
      {/* Proboscis */}
      <path d="M60 32 L60 20" stroke="#0b2819" strokeWidth="2" strokeLinecap="round"/>
      
      {/* Head */}
      <circle cx="60" cy="34" r="3" />
      
      {/* Thorax & Abdomen */}
      <path d="M57 37 C57 37 63 37 63 37 L64 50 L60 62 L56 50 Z" />
      
      {/* Upper Wings */}
      <path d="M57 39 C30 25 15 45 45 48 Z" />
      <path d="M63 39 C90 25 105 45 75 48 Z" />
      
      {/* Lower Wings */}
      <path d="M57 43 C35 40 30 55 48 55 Z" />
      <path d="M63 43 C85 40 90 55 72 55 Z" />
      
      {/* Front Legs */}
      <path d="M58 40 C45 35 30 45 25 60" stroke="#0b2819" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M62 40 C75 35 90 45 95 60" stroke="#0b2819" strokeWidth="2" fill="none" strokeLinecap="round"/>
      
      {/* Middle Legs */}
      <path d="M58 45 C45 45 30 55 25 70" stroke="#0b2819" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M62 45 C75 45 90 55 95 70" stroke="#0b2819" strokeWidth="2" fill="none" strokeLinecap="round"/>
      
      {/* Back Legs */}
      <path d="M58 48 C50 60 40 75 35 85" stroke="#0b2819" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M62 48 C70 60 80 75 85 85" stroke="#0b2819" strokeWidth="2" fill="none" strokeLinecap="round"/>
    </g>
  </svg>
);
