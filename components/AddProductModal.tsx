/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import Spinner from './Spinner';
import { XIcon } from './icons';

interface NanoBananaModalProps {
  onClose: () => void;
  onApply: (prompt: string) => void;
  isLoading: boolean;
}

const NanoBananaModal: React.FC<NanoBananaModalProps> = ({ onClose, onApply, isLoading }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onApply(prompt);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in backdrop-blur-sm">
      <div className="bg-gray-800/80 border border-gray-700 rounded-2xl shadow-2xl p-8 max-w-lg w-full relative transform transition-all animate-slide-up">
        {isLoading && (
          <div className="absolute inset-0 bg-gray-800/90 rounded-2xl z-20 flex flex-col items-center justify-center gap-4">
            <Spinner />
            <p className="text-gray-300">Banana magic in progress...</p>
          </div>
        )}
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors disabled:opacity-50"
          aria-label="Close modal"
          disabled={isLoading}
        >
          <XIcon className="w-6 h-6" />
        </button>

        <div className="flex flex-col items-center text-center">
            <h2 className="text-3xl font-bold text-yellow-300 drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]">Nano Banana AI</h2>
            <p className="mt-2 text-gray-400 max-w-sm">Describe a fun or silly edit, and I'll try my best to make it happen!</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., 'add a tiny crown on the cat' or 'make the sky full of pizza'"
            className="bg-gray-900 border border-gray-600 text-gray-200 rounded-lg p-4 focus:ring-2 focus:ring-yellow-400 focus:outline-none transition w-full disabled:cursor-not-allowed disabled:opacity-60 text-base"
            rows={3}
            disabled={isLoading}
          />
          <button
            type="submit"
            className="w-full bg-gradient-to-br from-yellow-500 to-yellow-400 text-gray-900 font-bold py-4 px-6 rounded-lg transition-all duration-300 ease-in-out shadow-lg shadow-yellow-500/20 hover:shadow-xl hover:shadow-yellow-500/40 hover:-translate-y-px active:scale-95 active:shadow-inner text-base disabled:from-yellow-700 disabled:to-yellow-600 disabled:shadow-none disabled:cursor-not-allowed disabled:transform-none"
            disabled={isLoading || !prompt.trim()}
          >
            Go Bananas!
          </button>
        </form>
      </div>
    </div>
  );
};

export default NanoBananaModal;