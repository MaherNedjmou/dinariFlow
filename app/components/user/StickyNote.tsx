import React, { useState } from 'react';

export default function StickyNote() {
  const [savingsGoal, setSavingsGoal] = useState('');
  const [targetAmount, setTargetAmount] = useState<number | null>(null);
  const [targetDate, setTargetDate] = useState('');

    const formatDZD = (value: number | null) => {
        if (value === null) return "";
        return `${value.toLocaleString("fr-DZ")}`;
    };


  return (
    <>
      <div className="text-center">
        
        <div className="relative inline-block">
          {/* Pin */}
          <div 
            className="absolute left-1/2 bg-[#aaa] w-0.5 h-8 z-10"
            style={{ top: '-16px' }}
          >
            {/* Pin head (after) */}
            <div 
              className="absolute w-3 h-3 rounded-full bg-primary -left-[5px]"
              style={{
                top: '-10px',
                backgroundImage: 'radial-gradient(25% 25%, circle, hsla(0,0%,100%,.3), hsla(0,0%,0%,.3))',
                boxShadow: 'inset 0 0 0 1px hsla(0,0%,0%,.1), inset 3px 3px 3px hsla(0,0%,100%,.2), inset -3px -3px 3px hsla(0,0%,0%,.2), 23px 20px 3px hsla(0,0%,0%,.15)'
              }}
            />
            {/* Pin shadow (before) */}
            <div 
              className="absolute w-0.5 h-6 left-0 bg-black/10"
              style={{
                top: '8px',
                boxShadow: '0 0 .25em hsla(0,0%,0%,.1)',
                transform: 'rotate(57.5deg)',
                transformOrigin: '50% 100%'
              }}
            />
          </div>
          
          {/* Sticky Note */}
          <div 
            className="w-64 min-h-56 bg-[#eae672] relative"
            style={{
              filter: 'drop-shadow(3px 3px 10px rgba(0,0,0,0.8))'
            }}
          >
            {/* Before pseudo-element (shadow layer) */}
            <div 
              className="absolute right-8 -bottom-8 left-0 border-[1em] border-[#eae672] -z-10"
            />
            
            {/* After pseudo-element (folded corner) */}
            <div 
              className="absolute right-0 -bottom-8 w-0 h-0"
              style={{
                borderWidth: '2em 2em 0 0',
                borderStyle: 'solid',
                borderColor: '#d69722 transparent transparent transparent',
                filter: 'drop-shadow(-4px 5px 9px rgba(0,0,0,0.5))'
              }}
            />
            
            {/* Content */}
            <div className="p-8 pt-12">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Objective
                  </label>
                  <textarea
                    value={savingsGoal}
                    onChange={(e) => setSavingsGoal(e.target.value)}
                    className="w-full bg-transparent italic text-base text-gray-800 border-0 outline-none resize-none overflow-hidden tracking-tight"
                    style={{ 
                      letterSpacing: '-1px',
                      minHeight: '3em'
                    }}
                    rows={2}
                    placeholder="objective to achieve..."
                  />
                </div>
                
                <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Price
                </label>

                <div className="relative">
                    <input
                    type="text"
                    inputMode="numeric"
                    value={formatDZD(targetAmount)}
                    onChange={(e) => {
                        const raw = e.target.value.replace(/\D/g, "");
                        setTargetAmount(raw ? Number(raw) : null);
                    }}
                    className="w-full bg-transparent italic text-base text-gray-800 border-0 outline-none tracking-tight pr-12"
                    style={{ letterSpacing: "-1px" }}
                    placeholder="0"
                    />

                    {/* Currency suffix (visual guarantee) */}
                    <span className="absolute right-0 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-600">
                    DZD
                    </span>
                </div>
                </div>

                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Deadline
                  </label>
                  <input
                    type="date"
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                    className="w-full bg-transparent italic text-base text-gray-800 border-0 outline-none tracking-tight"
                    style={{ letterSpacing: '-1px' }}
                    placeholder="MM / DD / YYYY"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}