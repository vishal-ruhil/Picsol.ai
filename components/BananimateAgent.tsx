/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';

interface BananimateAgentProps {
  onMagicClick?: () => void;
  disabled?: boolean;
}

const BananimateAgent: React.FC<BananimateAgentProps> = ({ onMagicClick, disabled = false }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
    // Show the agent after a delay
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleClick = () => {
    if (isClicked || disabled) return; // Prevent re-triggering animation or clicking when disabled
    setIsClicked(true);
    onMagicClick?.();
    // Reset the clicked state after the animation completes
    setTimeout(() => setIsClicked(false), 600);
  };

  return (
    <div
      className={`bananimate-container ${isVisible ? 'visible' : ''} ${isClicked ? 'clicked' : ''} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      onClick={handleClick}
      title={disabled ? "Upload an image to use the Nano Banana AI!" : "Howdy! Click me for a surprise!"}
      aria-label="A friendly animated banana agent"
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
    >
      <svg viewBox="0 0 150 150" className="bananimate-svg">
        <g className="bananimate-body">
          {/* Main banana body */}
          <path
            d="M40.8,133.2c0,0-15.6-48.9,13.9-63.7s57-1.1,65.3,18.5s-16.7,64.2-47.3,66.8S40.8,133.2,40.8,133.2z"
            fill="#FFDB58"
            stroke="#D4A017"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Stem */}
          <path
            d="M106.1,88.1c8.3-17.2,14.6-26.6,6.3-33.3s-22.3,1.1-28.7,14.4"
            fill="#6B8E23"
            stroke="#556B2F"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
           {/* Bottom Tip */}
          <path
             d="M41.4,131.7c-4.1-1.1-6.1-4.6-4.9-7.1s4.6-3.6,7.1-2.4"
             fill="#654321"
           />
        </g>
        {/* Eyes & Mouth */}
        <g className="bananimate-face">
          <circle cx="73" cy="110" r="5" fill="#2F2F2F" />
          <circle cx="92" cy="112" r="5" fill="#2F2F2F" />
          <path d="M78,123.5a10,10 0 0 0 15,0" fill="none" stroke="#2F2F2F" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};

export default BananimateAgent;