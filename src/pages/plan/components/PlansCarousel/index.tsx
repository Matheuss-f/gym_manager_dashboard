import { useState } from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { IconButton } from '@mui/material';

import type { Plan } from '../../../../types/plans';
import PlanCard from '../PlanCard';

interface PlansCarouselProps {
  plans: Plan[];
  onEdit: (plan: Plan) => void;
}

function PlansCarousel({ plans, onEdit }: PlansCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  if (plans.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-white p-10 text-center">
        <p className="text-text-secondary">Nenhum plano cadastrado ainda.</p>
      </div>
    );
  }

  return (
    <div className="plans-carousel relative w-full min-w-0 px-12">
      <IconButton
        className={`plans-carousel-prev !absolute !left-0 !top-1/2 !z-20 !-translate-y-1/2 !bg-white !shadow-md ${
          isLocked ? '!invisible' : ''
        }`}
        aria-label="Ver planos anteriores"
      >
        <ChevronLeftIcon className="!text-primary" />
      </IconButton>

      <Swiper
        modules={[Navigation, Pagination]}
        navigation={{
          prevEl: '.plans-carousel-prev',
          nextEl: '.plans-carousel-next',
        }}
        pagination={{
          clickable: true,
        }}
        watchOverflow
        loop={plans.length > 3}
        centeredSlides={false}
        spaceBetween={20}
        slidesPerView={1}
        onSwiper={(swiper) => setIsLocked(swiper.isLocked)}
        onLock={() => setIsLocked(true)}
        onUnlock={() => setIsLocked(false)}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 2.5 },
          1280: { slidesPerView: 3 },
          1536: { slidesPerView: 3.2 },
        }}
        className="!py-6 !pb-12"
      >
        {plans.map((plan, index) => (
          <SwiperSlide
            key={plan.id}
            className={`!h-auto transition-all duration-300 ${
              !isLocked && activeIndex === index
                ? '!z-10 !-translate-y-1'
                : '!translate-y-0'
            }`}
          >
            <PlanCard plan={plan} onEdit={onEdit} />
          </SwiperSlide>
        ))}
      </Swiper>

      <IconButton
        className={`plans-carousel-next !absolute !right-0 !top-1/2 !z-20 !-translate-y-1/2 !bg-white !shadow-md ${
          isLocked ? '!invisible' : ''
        }`}
        aria-label="Ver próximos planos"
      >
        <ChevronRightIcon className="!text-primary" />
      </IconButton>
    </div>
  );
}

export default PlansCarousel;
