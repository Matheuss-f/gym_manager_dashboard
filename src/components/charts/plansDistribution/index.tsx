import { Doughnut } from 'react-chartjs-2';
import '../../../utils/chartConfig';
import PieChartIcon from '@mui/icons-material/PieChart';
function PlansDistribution() {
  const data = {
    labels: ['Plano Mensal', 'Plano Trimestral', 'Plano Anual'],
    datasets: [
      {
        data: [45, 30, 25],
        backgroundColor: ['#1749D1', '#8B5CF6', '#22C55E'],
        borderWidth: 0,
      },
    ],
  };

  const plans = [
    {
      name: 'Plano Mensal',
      students: 45,
      color: '#1749D1',
    },
    {
      name: 'Plano Trimestral',
      students: 30,
      color: '#8B5CF6',
    },
    {
      name: 'Plano Anual',
      students: 25,
      color: '#22C55E',
    },
  ];

  const totalStudents = plans.reduce((total, plan) => total + plan.students, 0);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '60%',
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
      },
      datalabels: {
        color: '#FFFFFF',
        font: {
          weight: 'bold' as const,
          size: 13,
        },
        formatter: (value: number, context: any) => {
          const values = context.dataset.data as number[];
          const total = values.reduce((sum, item) => sum + item, 0);

          return `${Math.round((value / total) * 100)}%`;
        },
      },
    },
  };

  return (
    <div className="rounded-xl border border-border bg-surface p-6">
      <div className="flex items-center gap-2">
        <PieChartIcon className="text-primary" fontSize="small" />
        <h2 className="text-lg font-semibold text-text-primary">
          Distribuição de planos
        </h2>
      </div>
      <p className="mt-1 text-sm text-text-secondary">
        Alunos distribuídos por modalidade de plano.
      </p>
      <div className="mt-6 flex h-56 items-center gap-8">
        <div className="h-full w-[45%]">
          <Doughnut data={data} options={options} />
        </div>
        <div className="flex flex-1 flex-col justify-center gap-5">
          <div className="flex flex-1 flex-col justify-center gap-5">
            {plans.map((plan) => {
              const percentage = Math.round(
                (plan.students / totalStudents) * 100,
              );
              return (
                <div
                  key={plan.name}
                  className="flex items-center justify-between gap-2"
                >
                  <div className="flex min-w-0 items-start gap-2">
                    <div
                      className="mt-1.5 h-3 w-3 shrink-0 rounded-full"
                      style={{ backgroundColor: plan.color }}
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-text-primary">
                        {plan.name}
                      </p>
                      <p className="text-xs text-text-secondary">
                        {plan.students} alunos
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-text-primary">
                    {percentage}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlansDistribution;
