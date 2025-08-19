import React, { useState, useEffect, useCallback } from 'react';
import { Slide } from '../types';

interface SlideshowProps {
  slides: Slide[];
  autoPlayInterval?: number;
}

const Slideshow: React.FC<SlideshowProps> = ({ slides, autoPlayInterval = 5000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, autoPlayInterval);

    return () => {
      clearInterval(timer);
    };
  }, [nextSlide, autoPlayInterval]);
  
  const goToSlide = (slideIndex: number) => {
    setCurrentIndex(slideIndex);
  };

  return (
    <div className="relative w-full aspect-video md:aspect-[16/5] overflow-hidden rounded-lg shadow-lg">
      <div className="w-full h-full flex transition-transform ease-in-out duration-1000" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
        {slides.map((slide) => (
          <img
            key={slide.id}
            src={slide.imageUrl}
            alt={slide.title}
            className="w-full h-full object-cover flex-shrink-0"
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-black/30"></div>

      <div className="absolute top-1/2 left-4 md:left-12 -translate-y-1/2 text-white p-4">
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold drop-shadow-md mb-2">{slides[currentIndex].title}</h2>
        <p className="text-base sm:text-lg md:text-2xl drop-shadow-md">{slides[currentIndex].subtitle}</p>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-3">
        {slides.map((_, slideIndex) => (
          <button
            key={slideIndex}
            onClick={() => goToSlide(slideIndex)}
            aria-label={`Go to slide ${slideIndex + 1}`}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentIndex === slideIndex ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white'
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default Slideshow;
