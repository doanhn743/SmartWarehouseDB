import {
    ResponsiveContainer,
    BarChart,
    Bar,
    CartesianGrid,
    Tooltip,
    XAxis,
    YAxis
} from 'recharts';

export default function TopSellingProductsChart({ data }) {

    return (
        <div className="card">

            <h2 className="text-lg font-semibold mb-4">
                🔥 Top 10 sản phẩm bán chạy
            </h2>

            <ResponsiveContainer
                width="100%"
                height={350}
            >

                <BarChart
                    data={data}
                    layout="vertical"
                    margin={{
                        left: 40
                    }}
                >

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis type="number" />

                    <YAxis
                        type="category"
                        dataKey="name"
                        width={180}
                    />

                    <Tooltip />

                    <Bar
                        dataKey="quantity"
                        fill="#3B82F6"
                        radius={[0, 6, 6, 0]}
                    />

                </BarChart>

            </ResponsiveContainer>

        </div>
    );

}