import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { Chip, IconButton } from '@mui/material';
import type { Plan } from '../../../../types/plans';
import { formatCurrency } from '../../../../utils/masks';

interface PlanCardProps {
  plan: Plan;
  onEdit: (plan: Plan) => void;
}

function PlanCard({ plan, onEdit }: PlanCardProps) {
  const frequency =
    plan.frequencyPerWeek === null
      ? 'Ilimitado'
      : `${plan.frequencyPerWeek}x por semana`;

  return (
    <div
      className={`relative flex h-full min-h-[440px] flex-col rounded-2xl border bg-white p-6 transition-shadow hover:shadow-lg ${
        plan.isPopular
          ? 'border-2 border-primary shadow-md'
          : 'border-border shadow-sm'
      }`}
    >
      {plan.isPopular && (
        <span className="absolute -top-3 left-6 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-white">
          Mais popular
        </span>
      )}

      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-xl font-bold text-text-primary">{plan.name}</h3>

          <p className="mt-1 text-sm text-text-secondary">{plan.description}</p>
        </div>

        <IconButton
          title="Editar plano"
          aria-label={`Editar plano ${plan.name}`}
          onClick={() => onEdit(plan)}
          size="small"
        >
          <EditOutlinedIcon fontSize="small" />
        </IconButton>
      </div>

      <div className="mt-6">
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold text-text-primary">
            {formatCurrency(plan.monthlyPrice)}
          </span>
          <span className="text-sm text-text-secondary">/mês</span>
        </div>

        <p className="mt-2 text-sm font-medium text-primary">{frequency}</p>
      </div>

      <div className="my-5 border-t border-border" />

      <div className="flex-1">
        <h4 className="mb-4 text-sm font-semibold text-text-primary">
          O que está incluso
        </h4>

        <ul className="space-y-3">
          {plan.benefits.map((benefit) => (
            <li
              key={benefit}
              className="flex items-start gap-2 text-sm text-text-secondary"
            >
              <CheckCircleIcon
                className="mt-0.5 shrink-0"
                sx={{ color: '#16A34A', fontSize: 19 }}
              />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
        <Chip
          label={plan.status}
          size="small"
          color={plan.status === 'Ativo' ? 'success' : 'default'}
          variant="outlined"
        />

        <IconButton
          title="Mais opções"
          aria-label={`Mais opções do plano ${plan.name}`}
          size="small"
        >
          <MoreHorizIcon />
        </IconButton>
      </div>
    </div>
  );
}

export default PlanCard;
