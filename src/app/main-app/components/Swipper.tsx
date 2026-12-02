"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import Tours_card from "@/src/shared/components/tours_card";

const slides = [1, 2, 3, 4, 5];

export default function CoverflowSlider() {
  return (
    <Swiper
      modules={[EffectCoverflow, Navigation]}
      slidesPerView={2.756}
      spaceBetween = {40}
      centeredSlides
      speed={600}
      loop
      autoplay ={true}
      loopAddBlankSlides={false}
      effect="coverflow"
      coverflowEffect={{ rotate: 0 }}
      className="w-full h-148.5"
    >   
      {slides.map((item) => (
        <SwiperSlide
          key={item}
          className="flex items-center gap-5 justify-center rounded-2xl h-800 bg-gray-800 border border-b-0 will-change-transform [.swiper-slide-active]:scale-y-[0.96] [.swiper-slide-active]:-translate-y-[12px]"
        >
            <Tours_card />
        </SwiperSlide>
      ))}
    </Swiper>
        
    )
}


