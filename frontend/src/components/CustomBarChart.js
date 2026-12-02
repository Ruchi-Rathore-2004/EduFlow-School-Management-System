import React from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    Cell,
    ResponsiveContainer,
    CartesianGrid,
    Legend,
} from "recharts";
import { Box, Paper, Typography, useTheme } from "@mui/material";

const PALETTE = [
    "#4f46e5",
    "#3b82f6",
    "#6366f1",
    "#0ea5e9",
    "#8b5cf6",
    "#10b981",
    "#f59e0b",
];

const CustomTooltipContent = ({ active, payload, dataKey }) => {
    const theme = useTheme();
    if (active && payload && payload.length) {
        const item = payload[0].payload;
        return (
            <Paper
                elevation={0}
                sx={{
                    p: 1.5,
                    borderRadius: "10px",
                    border: `1px solid ${theme.palette.divider}`,
                    backgroundColor: "background.paper",
                    boxShadow: "0 10px 24px -4px rgba(15, 23, 42, 0.16)",
                }}
            >
                {dataKey === "attendancePercentage" ? (
                    <>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "text.primary" }}>
                            {item.subject}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "text.secondary", display: "block" }}>
                            Attended: {item.attendedClasses} / {item.totalClasses} sessions
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 700, color: "primary.main", mt: 0.25 }}>
                            {item.attendancePercentage}% Attendance
                        </Typography>
                    </>
                ) : (
                    <>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "text.primary" }}>
                            {item.subName?.subName || item.subject || "Subject"}
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 700, color: "primary.main", mt: 0.25 }}>
                            Marks: {item.marksObtained} / 100
                        </Typography>
                    </>
                )}
            </Paper>
        );
    }
    return null;
};

const CustomBarChart = ({ chartData = [], dataKey = "marksObtained", height = 320 }) => {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    const formattedData = Array.isArray(chartData)
        ? chartData.map((d) => ({
              ...d,
              numericValue: Number(d[dataKey]) || 0,
              labelName: dataKey === "marksObtained" ? d.subName?.subName || d.subject || "Subject" : d.subject,
          }))
        : [];

    const legendName = dataKey === "attendancePercentage" ? "Attendance (%)" : "Marks Obtained";

    return (
        <Box sx={{ width: "100%", height }}>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={formattedData} margin={{ top: 12, right: 16, left: -12, bottom: 8 }}>
                    <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke={isDark ? "rgba(148,163,184,0.12)" : "#e2e8f0"}
                    />
                    <XAxis
                        dataKey="labelName"
                        tick={{ fill: theme.palette.text.secondary, fontSize: 12, fontWeight: 500 }}
                        axisLine={{ stroke: theme.palette.divider }}
                        tickLine={false}
                    />
                    <YAxis
                        domain={[0, 100]}
                        tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                    />
                    <Tooltip
                        cursor={{ fill: isDark ? "rgba(99,102,241,0.08)" : "rgba(79,70,229,0.05)" }}
                        content={<CustomTooltipContent dataKey={dataKey} />}
                    />
                    <Legend
                        wrapperStyle={{ fontSize: "12px", paddingTop: "8px", color: theme.palette.text.secondary }}
                    />
                    <Bar
                        dataKey="numericValue"
                        name={legendName}
                        radius={[8, 8, 0, 0]}
                        maxBarSize={48}
                    >
                        {formattedData.map((_, index) => (
                            <Cell key={`cell-${index}`} fill={PALETTE[index % PALETTE.length]} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </Box>
    );
};

export default CustomBarChart;
