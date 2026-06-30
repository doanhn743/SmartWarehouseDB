import {
    ResponsiveContainer,
    BarChart,
    Bar,
    CartesianGrid,
    Tooltip,
    XAxis,
    YAxis
} from 'recharts';

export default function CategoryStockChart({ data }) {

    return (
        <div className="card">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
                📊 Số lượng tồn kho theo danh mục
            </h2>

            <ResponsiveContainer
                width="100%"
                height={350}
            >
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis
                        dataKey="category"
                    />

                    <YAxis />

                    <Tooltip />

                    <Bar
                        dataKey="quantity"
                        radius={[6, 6, 0, 0]}
                        fill="#3b82f6"
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}