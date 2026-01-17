import React from 'react';
import type { Status } from '../types';

interface StatusIndicatorProps {
  status: Status;
  className?: string;
}

const StatusIndicator: React.FC<StatusIndicatorProps> = ({ status, className = '' }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'idle': return 'bg-gray-400';
      case 'streaming': return 'bg-blue-500 animate-pulse';
      case 'done': return 'bg-green-500';
      case 'error': return 'bg-red-500';
      default: return 'bg-gray-400';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'idle': return 'Idle';
      case 'streaming': return 'Streaming';
      case 'done': return 'Done';
      case 'error': return 'Error';
      default: return 'Unknown';
    }
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className={`w-3 h-3 rounded-full ${getStatusColor()}`} />
      <span className="font-medium capitalize">{getStatusText()}</span>
    </div>
  );
};

export default StatusIndicator;