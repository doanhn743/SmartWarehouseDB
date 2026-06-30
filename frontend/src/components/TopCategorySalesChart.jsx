import {
    ResponsiveContainer,
    BarChart,
    Bar,
    CartesianGrid,
    Tooltip,
    XAxis,
    YAxis
} from "recharts";

export default function TopCategorySalesChart({ data }) {

    return (

        <div className="card">

            <h2 className="text-lg font-semibold mb-4">
                🏆 Danh mục bán chạy
            </h2>

            <ResponsiveContainer
                width="100%"
                height={350}
            >

                <BarChart data={data}>

                    <CartesianGrid strokeDasharray="3 3"/>

                    <XAxis dataKey="category"/>

                    <YAxis/>

                    <Tooltip/>

                    <Bar
                        dataKey="quantity"
                        fill="#10B981"
                    />

                </BarChart>

            </ResponsiveContainer>

        </div>

    );

}