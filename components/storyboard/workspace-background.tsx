"use client"

import { useEffect, useState } from "react"

export function WorkspaceBackground() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Soft light rays */}
      <div 
        className="absolute top-0 left-1/4 w-[600px] h-[600px] opacity-[0.03]"
        style={{
          background: "conic-gradient(from 180deg at 50% 50%, transparent, rgba(69, 183, 209, 0.3), transparent)",
        }}
      />
      
      {/* Floating particles */}
      {mounted && (
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-0.5 h-0.5 bg-foreground/20 rounded-full animate-particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${15 + Math.random() * 20}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Film grain overlay */}
      <div 
        className="absolute inset-0 opacity-[0.015] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      <style jsx>{`
        @keyframes particle {
          0%, 100% { 
            opacity: 0;
            transform: translateY(0) translateX(0);
          }
          10% { opacity: 0.5; }
          90% { opacity: 0.5; }
          100% { 
            opacity: 0;
            transform: translateY(-100px) translateX(20px);
          }
        }
        .animate-particle {
          animation: particle linear infinite;
        }
      `}</style>
    </div>
  )
}
