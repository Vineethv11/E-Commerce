import { Line } from "react-chartjs-2";

export default function AdminSalesChart({ data }) {
  return (
    <Line
      data={{
        labels: data.map(d => d.date),
        datasets: [
          {
            label: "Revenue",
            data: data.map(d => d.amount),
            borderColor: "#2563eb"
          }
        ]
      }}
    />
  );
}
