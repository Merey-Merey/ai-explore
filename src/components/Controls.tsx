import React, { useRef } from 'react';
import { Play, Pause, Upload, Copy, Settings } from 'lucide-react';
import type { Status } from '../types';

interface ControlsProps {
  onFileUpload: (file: File) => void;
  onPlay: () => void;
  onStop: () => void;
  status: Status;
  delay: number;
  onDelayChange: (delay: number) => void;
  onCopySpec: () => void;
  hasSpec: boolean;
  className?: string;
}

const Controls: React.FC<ControlsProps> = ({
  onFileUpload,
  onPlay,
  onStop,
  status,
  delay,
  onDelayChange,
  onCopySpec,
  hasSpec,
  className = '',
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.name.endsWith('.jsonl')) {
      onFileUpload(file);
    }
  };

  return (
    <div className={`space-y-4 ${className}`}>
      <h2 className="text-xl font-semibold mb-4">Controls</h2>
      
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <Upload size={18} />
          Load dump (.jsonl)
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".jsonl"
          onChange={handleFileSelect}
          className="hidden"
        />

        <button
          onClick={onPlay}
          disabled={status === 'streaming'}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
            status === 'streaming'
              ? 'bg-gray-300 cursor-not-allowed'
              : 'bg-green-600 hover:bg-green-700 text-white'
          }`}
        >
          <Play size={18} />
          Play
        </button>

        <button
          onClick={onStop}
          disabled={status !== 'streaming'}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
            status !== 'streaming'
              ? 'bg-gray-300 cursor-not-allowed'
              : 'bg-red-600 hover:bg-red-700 text-white'
          }`}
        >
          <Pause size={18} />
          Stop
        </button>

        {hasSpec && (
          <button
            onClick={onCopySpec}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
          >
            <Copy size={18} />
            Copy Spec
          </button>
        )}
      </div>

      <div className="pt-4 border-t">
        <div className="flex items-center gap-3">
          <Settings size={18} className="text-gray-500" />
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Playback Speed: {delay}ms
            </label>
            <input
              type="range"
              min="50"
              max="150"
              value={delay}
              onChange={(e) => onDelayChange(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Fast (50ms)</span>
              <span>Normal (100ms)</span>
              <span>Slow (150ms)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Controls;