import React from 'react';
import type { VegaSpec } from '../types';

interface SpecDisplayProps {
  spec: VegaSpec | null;
  onCopySpec: () => void;
  className?: string;
}

const SpecDisplay: React.FC<SpecDisplayProps> = ({ spec, onCopySpec, className = '' }) => {
  if (!spec) return null;

  return (
    <div className={className}>
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-lg font-semibold">Extracted Vega Spec</h3>
        <button
          onClick={onCopySpec}
          className="text-sm px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition"
        >
          Copy
        </button>
      </div>
      <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-auto text-sm max-h-64">
        {JSON.stringify(spec, null, 2)}
      </pre>
    </div>
  );
};

export default SpecDisplay;