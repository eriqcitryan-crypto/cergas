import React, { useEffect, useState } from 'react';
import { Pie, Line, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, Title, Tooltip, Legend, ArcElement, LineElement, CategoryScale, LinearScale, BarElement, PointElement } from 'chart.js';

ChartJS.register(Title, Tooltip, Legend, ArcElement, LineElement, CategoryScale, LinearScale, BarElement, PointElement);

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch('/api/stats')
      .then(r => r.json())
      .then(setStats);
  }, []);

  if (!stats) return <p>Loading dashboard...</p>;

  return (
    <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: '1fr 1fr', padding: 20 }}>
      <div>
        <h3>Tank Status</h3>
        <Pie data={{
          labels: ['Full', 'Empty', 'In Transit'],
          datasets: [{
            data: [stats.tanks.full, stats.tanks.empty, stats.tanks.transit],
            backgroundColor: ['#4caf50', '#f44336', '#2196f3']
          }]
        }} />
      </div>

      <div>
        <h3>Warehouse Stock Trend</h3>
        <Line data={{
          labels: stats.trends.dates,
          datasets: stats.trends.warehouses.map(wh => ({
            label: wh.name,
            data: wh.values,
            borderWidth: 2
          }))
        }} />
      </div>

      <div>
        <h3>Sales by Region</h3>
        <Bar data={{
          labels: stats.sales.regions,
          datasets: [{
            label: 'Total Sales (Rp)',
            data: stats.sales.values,
            backgroundColor: '#ff9800'
          }]
        }} />
      </div>

      <div>
        <h3>Delivery Timeline</h3>
        <ul>
          {stats.deliveries.map(d => (
            <li key={d.id}>
              {d.tank} → {d.customer} ({d.status})
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
