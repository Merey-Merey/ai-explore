import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';

interface ExpandableStreamOutputProps {
  text: string;
  className?: string;
}

const ExpandableStreamOutput: React.FC<ExpandableStreamOutputProps> = ({ 
  text, 
  className = '' 
}) => {
  const textAreaRef = useRef<HTMLTextAreaElement>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (textAreaRef.current) {
      textAreaRef.current.scrollTop = textAreaRef.current.scrollHeight;
    }
  }, [text]);

  const heightClass = isExpanded ? 'h-[700px]' : 'h-[400px]';

  return (
    <div className={`bg-white rounded-xl shadow p-6 ${className}`}>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Streaming Output</h2>
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-500">
            {text.length} chars • {text.split('\n').length} lines
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-1 px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-md transition"
            title={isExpanded ? "Collapse" : "Expand"}
          >
            {isExpanded ? (
              <>
                <Minimize2 size={14} />
                Collapse
              </>
            ) : (
              <>
                <Maximize2 size={14} />
                Expand
              </>
            )}
          </button>
        </div>
      </div>
      <div className="relative">
        <textarea
          ref={textAreaRef}
          value={text}
          readOnly
          className={`w-full ${heightClass} p-4 bg-gray-900 text-gray-100 font-mono text-sm rounded-lg overflow-auto resize-none whitespace-pre-wrap leading-relaxed border border-gray-700 transition-all duration-300`}
          placeholder="Load a .jsonl file and press Play to start..."
        />
        {!text && (
          <div className="absolute inset-0 flex items-center justify-center text-gray-500 pointer-events-none">
            <div className="text-center">
              <div className="mb-2 text-lg">Streaming Output</div>
              <div className="text-sm">The LLM response will appear here gradually</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpandableStreamOutput;