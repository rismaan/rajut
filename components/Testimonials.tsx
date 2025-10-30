import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Testimonial } from '../types';

const StarRating: React.FC<{ rating: number }> = ({ rating }) => (
  <div className="flex justify-center text-yellow-400">
    {[...Array(5)].map((_, i) => (
      <svg
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
  <div className="bg-white p-8 rounded-lg shadow-lg text-center h-full flex flex-col items-center">
    <img
      src={testimonial.imageUrl}
      alt={testimonial.name}
      className="w-24 h-24 rounded-full object-cover mx-auto -mt-20 border-4 border-white shadow-md"
    />
    <p className="text-gray-600 italic mt-6 flex-grow">"{testimonial.quote}"</p>
    <div className="mt-4">
      <StarRating rating={testimonial.rating} />
      <h4 className="font-bold text-lg text-brand-text mt-4">{testimonial.name}</h4>
      <p className="text-sm text-gray-500">{testimonial.location}</p>
    </div>
  </div>
);

interface TestimonialsProps {
    limit?: number;
}

const Testimonials: React.FC<TestimonialsProps> = ({ limit }) => {
  const testimonialsToShow = limit ? TESTIMONIALS.slice(0, limit) : TESTIMONIALS;
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-24 gap-x-8 pt-20">
      {testimonialsToShow.map(testimonial => (
        <TestimonialCard key={testimonial.id} testimonial={testimonial} />
      ))}
    </div>
  );
};

export default Testimonials;
