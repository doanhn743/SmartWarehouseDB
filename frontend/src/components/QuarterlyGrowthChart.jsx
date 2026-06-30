import {
    ResponsiveContainer,
    LineChart,
    Line,
    CartesianGrid,
    Tooltip,
    XAxis,
    YAxis
} from 'recharts';

export default function QuarterlyGrowthChart({ data = [] }) {

    const safeData = Array.isArray(data)
        ? data.map(i => ({
            quarter: i.quarter || 'N/A',
            revenue: Number(i.revenue) || 0
        }))
        : [];

    return (
        <div className="card" style={{ height: 320 }}>
            <h3 className="text-md font-semibold text-gray-700 mb-3">
                📈 Tăng trưởng theo quý
            </h3>

            <ResponsiveContainer width="100%" height="90%">
                <LineChart data={safeData}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="quarter" />

                    <YAxis
                        tickFormatter={(v) =>
                            new Intl.NumberFormat('vi-VN').format(v)
                        }
                    />

                    <Tooltip
                        formatter={(value) =>
                            new Intl.NumberFormat('vi-VN').format(value)
                        }
                    />

                    <Line
                        type="monotone"
                        dataKey="revenue"
                        stroke="#10b981"
                        strokeWidth={3}
                        dot={{ r: 4 }}
                        activeDot={{ r: 6 }}
                    />

                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}