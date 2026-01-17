import { useState, useRef, useCallback } from 'react';
import type { StreamEvent, Status } from '../types';

export const useStreamSimulator = () => {
  const [status, setStatus] = useState<Status>('idle');
  const [events, setEvents] = useState<StreamEvent[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [delay, setDelay] = useState(100);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const loadDump = async (file: File) => {
    try {
      const text = await file.text();
      const lines = text.split('\n').filter(line => line.trim());
      const parsedEvents = lines.map(line => JSON.parse(line));
      setEvents(parsedEvents);
      setCurrentIndex(0);
      setStatus('idle');
      return parsedEvents;
    } catch (error) {
      setStatus('error');
      throw error;
    }
  };

  const startStream = useCallback(
    (onToken: (delta: string) => void, onDone: () => void, onError: (msg: string) => void) => {
      if (events.length === 0 || status === 'streaming') return;

      setStatus('streaming');
      let index = currentIndex;

      const playNext = () => {
        if (index >= events.length) {
          setStatus('done');
          onDone();
          return;
        }

        const event = events[index];
        index++;

        switch (event.event) {
          case 'token':
            onToken(event.data.delta);
            break;
          case 'done':
            setStatus('done');
            onDone();
            return;
          case 'error':
            setStatus('error');
            onError(event.data.message);
            return;
        }

        setCurrentIndex(index);
        timerRef.current = setTimeout(playNext, delay);
      };

      playNext();
    },
    [events, currentIndex, delay, status]
  );

  const stopStream = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setStatus('idle');
  };

  const resetStream = () => {
    stopStream();
    setCurrentIndex(0);
    setStatus('idle');
  };

  return {
    status,
    events,
    currentIndex,
    delay,
    setDelay,
    loadDump,
    startStream,
    stopStream,
    resetStream,
  };
};