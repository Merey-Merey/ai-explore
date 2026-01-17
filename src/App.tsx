import { useState, useCallback, useRef } from 'react';
import { extractVegaSpec } from './utils/vegaExtractor';
import type { Status, VegaSpec } from './types';
import StatusIndicator from './components/StatusIndicator';
import ExpandableStreamOutput from './components/ExpandableStreamOutput';
import Controls from './components/Controls';
import VegaChartPreview from './components/VegaChartPreview';
import SpecDisplay from './components/SpecDisplay';

type StreamEvent = 
  | { event: 'token'; data: { delta: string } }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  | { event: 'done'; data: any }
  | { event: 'error'; data: { message: string } };

function App() {
  const [status, setStatus] = useState<Status>('idle');
  const [outputText, setOutputText] = useState('');
  const [vegaSpec, setVegaSpec] = useState<VegaSpec | null>(null);
  const [events, setEvents] = useState<StreamEvent[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [delay, setDelay] = useState(100);
  const timerRef = useRef<number | null>(null);

  const loadDump = async (file: File) => {
    try {
      const text = await file.text();
      const lines = text.split('\n').filter(line => line.trim());
      const parsedEvents = lines.map(line => JSON.parse(line)) as StreamEvent[];
      setEvents(parsedEvents);
      setCurrentIndex(0);
      setStatus('idle');
      setOutputText('');
      setVegaSpec(null);
    } catch (error) {
      console.error('Failed to load file:', error);
      setStatus('error');
    }
  };

  const startStream = useCallback(() => {
    if (events.length === 0 || status === 'streaming') return;

    setStatus('streaming');
    let index = currentIndex;

    const playNext = () => {
      if (index >= events.length) {
        setStatus('done');
        return;
      }

      const event = events[index];
      index++;

      if (event.event === 'token') {
        setOutputText(prev => {
          const newText = prev + event.data.delta;
          const spec = extractVegaSpec(newText);
          if (spec) {
            setVegaSpec(spec);
          }
          return newText;
        });
      } else if (event.event === 'done') {
        setStatus('done');
        return;
      } else if (event.event === 'error') {
        setStatus('error');
        return;
      }

      setCurrentIndex(index);
      timerRef.current = window.setTimeout(playNext, delay);
    };

    playNext();
  }, [events, currentIndex, delay, status]);

  const stopStream = () => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setStatus('idle');
  };

  const handleCopySpec = () => {
    if (vegaSpec) {
      navigator.clipboard.writeText(JSON.stringify(vegaSpec, null, 2));
      alert('Vega spec copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">AI Explore</h1>
        <p className="text-gray-600 mt-2">LLM Stream Explorer with Vega-Lite Visualization</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow p-6">
            <Controls
              onFileUpload={loadDump}
              onPlay={startStream}
              onStop={stopStream}
              status={status}
              delay={delay}
              onDelayChange={setDelay}
              onCopySpec={handleCopySpec}
              hasSpec={!!vegaSpec}
            />
            
            <StatusIndicator 
              status={status}
              className="mt-4"
            />
          </div>

          <div className="bg-white rounded-xl shadow p-6">
<ExpandableStreamOutput text={outputText} />
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow p-6">
            <VegaChartPreview spec={vegaSpec} />
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <SpecDisplay 
              spec={vegaSpec} 
              onCopySpec={handleCopySpec}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;