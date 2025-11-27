import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { WallData } from '../types';

interface VisualChartProps {
  callWall: WallData | null;
  putWall: WallData | null;
}

export const VisualChart: React.FC<VisualChartProps> = ({ callWall, putWall }) => {
  const data = [
    {
      name: 'Put OI',
      value: putWall?.value || 0,
      color: '#10b981', // Emerald 500
      strike: putWall?.strike
    },
    {
      name: 'Call OI',
      value: callWall?.value || 0,
      color: '#ef4444', // Red 500
      strike: callWall?.strike
    }
  ];

  return (
    <div className="h-24 w-full mt-2 opacity-80 hover:opacity-100 transition-opacity">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 0, right: 30, left: 0, bottom: 0 }}>
            <XAxis type="number" hide />
            <YAxis 
                dataKey="name" 
                type="category" 
                hide 
                width={1}
            />
            <Tooltip 
                cursor={{fill: 'transparent'}}
                contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '6px', fontSize: '12px' }}
                itemStyle={{ color: '#e5e7eb' }}
                formatter={(value: number) => [value.toLocaleString(), 'Open Interest']}
                labelStyle={{ display: 'none' }}
            />
            <Bar dataKey="value" barSize={12} radius={[0, 4, 4, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
    </div>
  );
};