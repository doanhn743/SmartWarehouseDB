import {
    ResponsiveContainer,
    BarChart,
    Bar,
    CartesianGrid,
    Tooltip,
    XAxis,
    YAxis
} from 'recharts';

export default function TopCustomersChart({ data = [] }) {

    // ÉP TYPE + CLEAN DATA (quan trọng nhất)
    const safeData = Array.isArray(data)
        ? data.map(item => ({
            customerName: item.customerName || 'Unknown',
            totalSpent: Number(item.totalSpent) || 0
        }))
        : [];

    return (
        <div className="card h-80">
            <h3 className="text-md font-semibold text-gray-700 mb-3">
                🧑‍🤝‍🧑 Top khách hàng
            </h3>

            <ResponsiveContainer width="100%" height="90%">
                <BarChart data={safeData} layout="vertical">

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis
                        type="number"
                        tickFormatter={(value) =>
                            new Intl.NumberFormat('vi-VN').format(value)
                        }
                    />

                    <YAxis
                        type="category"
                        dataKey="customerName"
                        width={140}
                    />

                    <Tooltip
                        formatter={(value) =>
                            new Intl.NumberFormat('vi-VN').format(value)
                        }
                    />

                    <Bar
                        dataKey="totalSpent"
                        fill="#3b82f6"
                        radius={[0, 6, 6, 0]}
                    />

                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}