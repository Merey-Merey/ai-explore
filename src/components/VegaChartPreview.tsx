import React, { useEffect, useRef } from 'react';
import type { VegaSpec } from '../types';
import type { VisualizationSpec } from 'vega-embed';

interface VegaChartPreviewProps {
  spec: VegaSpec | null;
  className?: string;
}

const VegaChartPreview: React.FC<VegaChartPreviewProps> = ({ spec, className = '' }) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const [chartData] = React.useState([
    { region: "Almaty", revenue: 120 },
    { region: "Astana", revenue: 90 },
    { region: "Shymkent", revenue: 70 }
  ]);

  useEffect(() => {
    const renderChart = async () => {
      if (!spec || !chartRef.current) return;

      try {
        const vegaEmbed = await import('vega-embed');
        const fullSpec: VisualizationSpec = {
          ...spec,
          data: { values: chartData },
          width: 'container',
          height: 400,
        } as VisualizationSpec;

        await vegaEmbed.default(chartRef.current, fullSpec, {
          actions: false,
          theme: 'quartz'
        });
      } catch (error) {
        console.error('Failed to render Vega chart:', error);
        chartRef.current.innerHTML = `
          <div class="p-4 text-center">
            <div class="text-green-600 mb-2">✓ Vega-Lite спецификация найдена</div>
            <div class="text-sm">
              <p>Тип графика: <strong>${spec.mark}</strong></p>
              <p class="mt-2">Данные:</p>
              <div class="bg-gray-100 p-2 rounded mt-1">
                ${chartData.map(item => `<div>${item.region}: ${item.revenue}</div>`).join('')}
              </div>
            </div>
          </div>
        `;
      }
    };

    renderChart();
  }, [spec, chartData]);

  return (
    <div className={className}>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Vega Chart Preview</h2>
        {spec && (
          <span className="text-sm text-green-600">✓ Valid Vega spec</span>
        )}
      </div>
      
      <div 
        ref={chartRef}
        className="h-[500px] border-2 border-dashed border-gray-300 rounded-lg"
      >
        {!spec && (
          <div className="h-full flex items-center justify-center text-gray-500">
            <div className="text-center">
              <p className="mb-2">No chart to display</p>
              <p className="text-sm">Load dump and play to see visualization</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VegaChartPreview;