'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { cn } from '@/lib/utils';

interface ChartData {
  name: string;
  value: number;
  category?: string;
  color?: string;
}

interface ProgressChartProps {
  variant?: 'bar' | 'line';
  data: ChartData[];
  title?: string;
  height?: number;
  className?: string;
}

export function ProgressChart({
  variant = 'bar',
  data,
  title,
  height = 200,
  className,
}: ProgressChartProps) {
  const formatTooltip = (value: number, name: string) => {
    if (name === 'value') {
      return [`$${value.toFixed(2)}`, 'Amount'];
    }
    return [value, name];
  };

  return (
    <div className={cn('bg-surface rounded-lg p-4 shadow-card', className)}>
      {title && (
        <h3 className="text-base font-semibold text-text-primary mb-4">
          {title}
        </h3>
      )}
      
      <ResponsiveContainer width="100%" height={height}>
        {variant === 'bar' ? (
          <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 12 }}
              stroke="#666"
            />
            <YAxis 
              tick={{ fontSize: 12 }}
              stroke="#666"
            />
            <Tooltip 
              formatter={formatTooltip}
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
                fontSize: '12px',
              }}
            />
            <Bar 
              dataKey="value" 
              fill="hsl(220, 80%, 50%)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        ) : (
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 12 }}
              stroke="#666"
            />
            <YAxis 
              tick={{ fontSize: 12 }}
              stroke="#666"
            />
            <Tooltip 
              formatter={formatTooltip}
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
                fontSize: '12px',
              }}
            />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="hsl(220, 80%, 50%)"
              strokeWidth={3}
              dot={{ fill: 'hsl(220, 80%, 50%)', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
