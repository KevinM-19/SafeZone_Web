// Inicialización del gráfico Chart.js

const ctx = document.getElementById('reportesChart').getContext('2d');

// Crear degradado
const gradient = ctx.createLinearGradient(0, 0, 0, 300);
gradient.addColorStop(0, 'rgba(49, 119, 255, 0.6)');
gradient.addColorStop(1, 'rgba(49, 119, 255, 0)');

new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
    datasets: [{
      data: [12, 19, 8, 25, 20, 30],
      borderColor: '#3177FF',
      borderWidth: 4,
      tension: 0.4,
      backgroundColor: gradient,
      fill: true,
      pointBackgroundColor: '#3177FF',
      pointBorderColor: '#fff',
      pointBorderWidth: 2,
      pointRadius: 5
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#888' }
      },
      y: {
        grid: { color: 'rgba(255,255,255,0.1)' },
        ticks: { color: '#888' }
      }
    }
  }
});
