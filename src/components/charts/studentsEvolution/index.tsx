import { Line } from 'react-chartjs-2';
import type { ScriptableContext } from 'chart.js';
import '../../../utils/chartConfig';
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined';

function StudentsEvolution() {
  const data = {
    labels: ['Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
    datasets: [
      {
        label: 'Alunos ativos',
        borderColor: '#1749D1',
        data: [120, 145, 160, 185, 210, 248],
        backgroundColor: (context: ScriptableContext<'line'>) => {
          const chart = context.chart;
          const { ctx, chartArea } = chart;

          if (!chartArea) {
            return undefined;
          }

          const gradient = ctx.createLinearGradient(
            0,
            chartArea.top,
            0,
            chartArea.bottom,
          );

          gradient.addColorStop(0, 'rgba(23, 73, 209, 0.30)');
          gradient.addColorStop(1, 'rgba(23, 73, 209, 0)');

          return gradient;
        },
        borderWidth: 3,
        tension: 0.4,
        fill: true,
        pointRadius: 4,
        pointBackgroundColor: '#1749D1',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
      },
      datalabels: {
        display: true,
        anchor: 'end' as const,
        align: 'top' as const,
        offset: 2,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: '#E2E8F0',
        },
      },
      x: {
        grid: {
          color: '#E2E8F0',
        },
      },
    },
  };

  return (
    <div className="rounded-xl border border-border bg-surface p-6">
      <div className="flex items-center gap-2">
        <TrendingUpOutlinedIcon className="text-primary" fontSize="small" />
        <h2 className="text-lg font-semibold text-text-primary">
          Evolução de alunos
        </h2>
      </div>

      <p className="mt-1 text-sm text-text-secondary">
        Crescimento da quantidade de alunos nos últimos meses.
      </p>

      <div className="mt-6 h-72">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}

export default StudentsEvolution;
