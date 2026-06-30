import {
    ResponsiveContainer,
    BarChart,
    Bar,
    CartesianGrid,
    Tooltip,
    XAxis,
    YAxis,
    Cell
} from "recharts";

export default function InventoryAgingChart({ data }) {

    const getColor = (days) => {

        if(days>=90) return "#dc2626";

        if(days>=60) return "#ea580c";

        if(days>=30) return "#ca8a04";

        return "#16a34a";

    };

    return (

        <div className="card">

            <h2 className="text-lg font-semibold mb-4">

                📦 Tuổi tồn kho sản phẩm

            </h2>

            <ResponsiveContainer
                width="100%"
                height={420}
            >

                <BarChart
                    data={data}
                    layout="vertical"
                    margin={{
                        left:40,
                        right:20
                    }}
                >

                    <CartesianGrid strokeDasharray="3 3"/>

                    <XAxis
                        type="number"
                        label={{
                            value:"Ngày",
                            position:"insideBottom"
                        }}
                    />

                    <YAxis
                        type="category"
                        dataKey="name"
                        width={180}
                    />

                    <Tooltip/>

                    <Bar dataKey="daysInStock">

                        {
                            data.map((item,index)=>(
                                <Cell
                                    key={index}
                                    fill={getColor(item.daysInStock)}
                                />
                            ))
                        }

                    </Bar>

                </BarChart>

            </ResponsiveContainer>

        </div>

    );

}