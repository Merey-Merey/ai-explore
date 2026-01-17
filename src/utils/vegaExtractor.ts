import type { VegaSpec } from '../types';

export const extractVegaSpec = (text: string): VegaSpec | null => {
  try {
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/);
    const jsonString = jsonMatch ? jsonMatch[1] : text;

    const cleaned = jsonString
      .replace(/^```json\s*/, '')
      .replace(/\s*```$/, '')
      .trim();

    if (!cleaned) return null;

    const spec = JSON.parse(cleaned) as VegaSpec;
    
    if (!spec.mark || !spec.encoding) {
      throw new Error('Invalid Vega spec: missing mark or encoding');
    }

    return spec;
  } catch (error) {
    console.warn('Failed to parse Vega spec:', error);
    return null;
  }
};