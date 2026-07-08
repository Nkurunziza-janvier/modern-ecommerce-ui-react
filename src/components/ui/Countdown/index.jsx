import React, { useState, useEffect } from 'react'

export default function Countdown({ targetDate, className }) {
 const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

 useEffect(() => {
  const calculate = () => {
   const diff = new Date(targetDate) - new Date()
   if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
   return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
   }
  }
  setTimeLeft(calculate())
  const interval = setInterval(() => setTimeLeft(calculate()), 1000)
  return () => clearInterval(interval)
 }, [targetDate])

 const pad = (n) => String(n).padStart(2, '0')

 return (
  <div className={`flex items-center gap-2 ${className || ''}`}>
   {Object.entries(timeLeft).map(([key, value]) => (
    <div key={key} className="flex items-center gap-2">
     <div className="bg-gray-900 text-white rounded-lg px-2.5 py-1.5 min-w-[40px] text-center">
      <span className="text-lg font-bold tabular-nums">{pad(value)}</span>
     </div>
     <span className="text-xs font-medium text-secondary-400 uppercase">{key[0]}</span>
    </div>
   ))}
  </div>
 )
}
