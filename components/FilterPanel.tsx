/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';

interface FilterPanelProps {
  onApplyFilter: (prompt: string) => void;
  isLoading: boolean;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ onApplyFilter, isLoading }) => {
  const [selectedPresetPrompt, setSelectedPresetPrompt] = useState<string | null>(null);
  const [customPrompt, setCustomPrompt] = useState('');

  const presets = [
    {
      name: 'Synthwave',
      prompt: 'Apply a vibrant 80s synthwave aesthetic with neon magenta and cyan glows, and subtle scan lines.',
      previewStyle: { backgroundImage: 'linear-gradient(45deg, #f0f, #0ff)' }
    },
    {
      name: 'Anime',
      prompt: 'Give the image a vibrant Japanese anime style, with bold outlines, cel-shading, and saturated colors.',
      previewStyle: { background: 'linear-gradient(45deg, #F97316, #EC4899, #8B5CF6)' }
    },
    {
      name: 'Lomo',
      prompt: 'Apply a Lomography-style cross-processing film effect with high-contrast, oversaturated colors, and dark vignetting.',
      previewStyle: {
          backgroundImage: 'radial-gradient(ellipse at center, rgba(255,255,255,0) 0%, rgba(0,0,0,0.8) 100%), linear-gradient(to bottom right, #EF4444, #F59E0B)'
      }
    },
    {
        name: 'Film Noir',
        prompt: 'Convert the image to a high-contrast black and white film noir style, with deep shadows and dramatic lighting.',
        previewStyle: { background: 'linear-gradient(45deg, #222, #888)' }
    },
    {
        name: 'Watercolor',
        prompt: 'Transform the image to look like a soft watercolor painting with bleeding colors and textured paper.',
        previewStyle: { background: 'linear-gradient(45deg, #A7F3D0, #A5B4FC, #FBCFE8)' }
    },
    {
        name: 'Vintage',
        prompt: "Apply a faded, vintage photograph effect with a sepia tone, dust, and scratches.",
        previewStyle: { background: 'linear-gradient(45deg, #785a28, #d4c5a9)' }
    },
    {
        name: 'Pop Art',
        prompt: "Re-imagine the image in a bold, colorful Andy Warhol-style pop art screen print.",
        previewStyle: { background: 'linear-gradient(45deg, #FACC15, #EC4899, #3B82F6)' }
    },
    {
      name: 'Glitch',
      prompt: 'Transform the image into a futuristic holographic projection with digital glitch effects and chromatic aberration.',
      previewStyle: {
        backgroundImage: `
          linear-gradient(45deg, rgba(255,0,0,0.5) 0%, rgba(0,255,0,0.5) 50%, rgba(0,0,255,0.5) 100%),
          linear-gradient(-45deg, #000 33%, #fff 33%, #fff 66%, #000 66%)
        `
      }
    },
    {
        name: 'Blueprint',
        prompt: 'Transform the image into a technical blueprint drawing with white lines on a blue background.',
        previewStyle: { background: 'linear-gradient(45deg, #2563EB, #3B82F6)' }
    },
    {
        name: 'Infrared',
        prompt: 'Apply a false-color infrared photography effect, with vibrant reds for foliage and dark skies.',
        previewStyle: { background: 'linear-gradient(45deg, #DC2626, #F87171, #4F46E5)' }
    },
    {
        name: 'Claymation',
        prompt: 'Give the image a charming claymation or stop-motion animation look, with soft textures and slightly exaggerated forms.',
        previewStyle: { background: 'linear-gradient(45deg, #F97316, #F59E0B, #EAB308)' }
    },
    {
        name: 'Pixel Art',
        prompt: 'Convert the image into 16-bit pixel art, with a limited color palette and blocky details.',
        previewStyle: { background: 'linear-gradient(45deg, #A855F7, #4F46E5, #000)' }
    },
  ];

  const activePrompt = selectedPresetPrompt || customPrompt;

  const handlePresetClick = (prompt: string) => {
    // If clicking the same preset, deselect it. Otherwise, select the new one.
    if (selectedPresetPrompt === prompt) {
      setSelectedPresetPrompt(null);
    } else {
      setSelectedPresetPrompt(prompt);
      setCustomPrompt('');
    }
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomPrompt(e.target.value);
    setSelectedPresetPrompt(null);
  };

  const handleApply = () => {
    if (activePrompt) {
      onApplyFilter(activePrompt);
    }
  };

  return (
    <div className="w-full bg-gray-800/50 border border-gray-700 rounded-lg p-6 flex flex-col gap-6 animate-fade-in backdrop-blur-sm">
      <h3 className="text-xl font-bold text-center text-gray-100">AI Filter Gallery</h3>
      
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
        {presets.map(preset => (
          <button
            key={preset.name}
            onClick={() => handlePresetClick(preset.prompt)}
            disabled={isLoading}
            className={`flex flex-col items-center gap-2 rounded-lg p-2 transition-all duration-200 ease-in-out hover:bg-white/10 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed group ${selectedPresetPrompt === preset.prompt ? 'ring-2 ring-offset-2 ring-offset-gray-800 ring-blue-500 bg-white/5' : 'bg-transparent'}`}
            aria-pressed={selectedPresetPrompt === preset.prompt}
          >
            <div 
              style={preset.previewStyle}
              className="w-full aspect-square rounded-md border border-white/10 group-hover:border-white/30 transition-all"
              aria-hidden="true"
            ></div>
            <span className="text-sm font-semibold text-gray-200 text-center">{preset.name}</span>
          </button>
        ))}
      </div>

      <div className="relative">
        <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-gray-600"></div>
        </div>
        <div className="relative flex justify-center">
            <span className="bg-gray-800/50 px-2 text-sm text-gray-400 backdrop-blur-sm rounded-full">OR</span>
        </div>
      </div>


      <input
        type="text"
        value={customPrompt}
        onChange={handleCustomChange}
        placeholder="Describe your own custom filter..."
        className={`flex-grow bg-gray-800 border border-gray-600 text-gray-200 rounded-lg p-4 focus:ring-2 focus:ring-blue-500 focus:outline-none transition w-full disabled:cursor-not-allowed disabled:opacity-60 text-base ${customPrompt ? 'ring-2 ring-blue-500' : ''}`}
        disabled={isLoading}
      />
      
      {activePrompt && (
        <div className="animate-fade-in flex flex-col gap-4 pt-2">
          <button
            onClick={handleApply}
            className="w-full bg-gradient-to-br from-blue-600 to-blue-500 text-white font-bold py-4 px-6 rounded-lg transition-all duration-300 ease-in-out shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-px active:scale-95 active:shadow-inner text-base disabled:from-blue-800 disabled:to-blue-700 disabled:shadow-none disabled:cursor-not-allowed disabled:transform-none"
            disabled={isLoading || !activePrompt.trim()}
          >
            Apply Filter "{customPrompt ? 'Custom' : presets.find(p => p.prompt === selectedPresetPrompt)?.name}"
          </button>
        </div>
      )}
    </div>
  );
};

export default FilterPanel;