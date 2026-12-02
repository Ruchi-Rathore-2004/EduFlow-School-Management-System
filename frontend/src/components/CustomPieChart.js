import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Paper, Typography, useTheme } from '@mui/material';

const DEFAULT_COLORS = ['#10b981', '#ef4444'];

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    if (percent < 0.05) return null;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
        <text x={x} y={y} fill="#ffffff" textAnchor="middle" dominantBaseline="central" fontWeight="700" fontSize="11">
            {`${(percent * 100).toFixed(0)}%`}
        </text>
    );
};

const CustomTooltip = ({ active, payload, unit = '%' }) => {
    const theme = useTheme();
    if (active && payload && payload.length) {
        const entry = payload[0];
        return (
            <Paper
                elevation={0}
                sx={{
                    px: 1.5,
                    py: 1,
                    borderRadius: '10px',
                    border: `1px solid ${theme.palette.divider}`,
                    backgroundColor: 'background.paper',
                    boxShadow: '0 8px 20px rgba(15, 23, 42, 0.14)',
                }}
            >
                <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.primary', display: 'block' }}>
                    {entry.name}
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 700, color: entry.color || 'primary.main' }}>
                    {typeof entry.value === 'number' ? entry.value.toFixed(1).replace(/\.0$/, '') : entry.value}{unit}
                </Typography>
            </Paper>
        );
    }
    return null;
};

const CustomPieChart = ({ data = [], colors = DEFAULT_COLORS, height = 210, unit = '%' }) => {
    return (
        <ResponsiveContainer width="100%" height={height}>
            <PieChart>
                <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={renderCustomizedLabel}
                    outerRadius={Math.min(72, Math.floor(height * 0.34))}
                    innerRadius={Math.min(38, Math.floor(height * 0.18))}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                >
                    {data.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                </Pie>
                <Tooltip content={<CustomTooltip unit={unit} />} />
                <Legend
                    iconType="circle"
                    iconSize={8}
                    wrapperStyle={{ fontSize: '12px', fontWeight: 500 }}
                />
            </PieChart>
        </ResponsiveContainer>
    );
};

export default CustomPieChart;
