import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { Swiper as SwiperInstance } from 'swiper';
import { A11y, Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { TestimonialItem } from '../../types';

const CAROUSEL_A11Y = {
  enabled: true,
  paginationBulletMessage: 'Ir para o depoimento {{index}}',
  containerMessage: 'Depoimentos de clientes',
  slideLabelMessage: '{{index}} de {{slidesLength}}',
};

interface TestimonialsCarouselProps {
  testimonials: TestimonialItem[];
}

const TestimonialsCarousel: React.FC<TestimonialsCarouselProps> = ({ testimonials }) => {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [isPlaying, setIsPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const togglePlaying = () => {
    if (isPlaying) swiper?.autoplay.stop();
    else swiper?.autoplay.start();
    setIsPlaying(!isPlaying);
  };

  return (
    <div>
      <Swiper
        modules={[A11y, Pagination, Autoplay]}
        onSwiper={setSwiper}
        spaceBetween={24}
        slidesPerView={1}
        pagination={{ clickable: true }}
        autoplay={isPlaying ? { delay: 5000, pauseOnMouseEnter: true, disableOnInteraction: false } : false}
        a11y={CAROUSEL_A11Y}
        breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
        className="pb-12"
      >
        {testimonials.map((dep) => (
          <SwiperSlide key={dep.id} className="h-auto">
            <figure className="h-full bg-white p-6 rounded-3xl border border-wheat/25 shadow-artisan flex flex-col justify-between">
              <div>
                <div
                  role="img"
                  aria-label={`Avaliação: ${dep.rating} de 5 estrelas`}
                  className="text-lg leading-none text-wheat-dark mb-3"
                >
                  {'★'.repeat(dep.rating)}
                </div>
                <blockquote className="text-sm text-ink leading-relaxed italic">
                  “{dep.text}”
                </blockquote>
              </div>

              <figcaption className="pt-4 mt-5 border-t border-wheat/20">
                <strong className="block font-display text-base text-coffee">{dep.name}</strong>
                <span className="block text-xs text-ink-muted">{dep.neighborhood}</span>
                {dep.orderHighlight && (
                  <span className="inline-block mt-2 px-2.5 py-1 rounded-full bg-cream-warm text-terracotta text-[11px] font-bold">
                    {dep.orderHighlight}
                  </span>
                )}
              </figcaption>
            </figure>
          </SwiperSlide>
        ))}
      </Swiper>

      {testimonials.length > 1 && (
        <button
          type="button"
          onClick={togglePlaying}
          className="mt-4 mx-auto flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-wheat/40 text-coffee text-xs font-bold"
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {isPlaying ? 'Pausar depoimentos' : 'Passar automaticamente'}
        </button>
      )}
    </div>
  );
};

export default TestimonialsCarousel;
