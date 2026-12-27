import GroupsIcon from '@mui/icons-material/Groups';
import StarIcon from '@mui/icons-material/Star';
import AddIcon from '@mui/icons-material/Add';
import { Button } from '@mui/material';

import { plansMock } from '../../mocks/plans';
import type { Plan } from '../../types/plans';
import PlansCarousel from './components/PlansCarousel';

function Plans() {
  const popularPlan = plansMock.find((plan) => plan.isPopular);

  const handleEdit = (plan: Plan) => {
    console.info('Plano selecionado para edição:', plan);
  };

  return (
    <div className="pb-8">
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-text-primary">
              Planos da Academia
            </h1>
            <p className="mt-1 text-base text-text-secondary">
              Gerencie os planos, preços e benefícios oferecidos aos seus
              alunos.
            </p>
          </div>
        </div>
        <div className="flex flex-col items-start justify-between gap-5 xl:flex-row xl:items-center">
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 xl:max-w-[670px]">
            <div className="flex items-center gap-5 rounded-xl bg-blue-50 p-5">
              <GroupsIcon className="!text-primary" fontSize="large" />
              <div>
                <p className="text-sm text-text-secondary">
                  Planos cadastrados
                </p>
                <p className="text-2xl font-bold text-text-primary">
                  {plansMock.length}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-5 rounded-xl bg-blue-50 p-5">
              <StarIcon className="!text-primary" fontSize="large" />
              <div>
                <p className="text-sm text-text-secondary">
                  Plano mais popular
                </p>
                <p className="text-xl font-bold text-text-primary">
                  {popularPlan?.name ?? 'Nenhum'}
                </p>
              </div>
            </div>
          </div>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            disabled
            sx={{
              minHeight: 56,
              px: 4,
              borderRadius: '10px',
              textTransform: 'none',
              fontWeight: 600,
              whiteSpace: 'nowrap',
            }}
          >
            Novo Plano
          </Button>
        </div>
        <PlansCarousel plans={plansMock} onEdit={handleEdit} />
      </div>
    </div>
  );
}

export default Plans;
