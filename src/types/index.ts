export type StreamEvent = 
  | { event: 'token'; data: { delta: string } }
  | { event: 'done'; data: unknown }
  | { event: 'error'; data: { message: string } };

export type Status = 'idle' | 'streaming' | 'done' | 'error';

export interface VegaSpec {
  mark: string;
  encoding: Record<string, unknown>;
  [key: string]: unknown;
}