export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role?: string;
  avatar: string;
  rating: number; // 1-5
}

export const testimonials: Testimonial[] = [
  {
    id: "testimonial-1",
    quote: "Choosing Suryamtech was the best decision for our solar needs. Their team was professional, knowledgeable, and delivered exceptional results. Our electricity bills have reduced by 70% and the system works flawlessly.",
    name: "Sachin Singh",
    role: "Homeowner, Bhopal",
    avatar: "/images/testimonials/sachin-singh.jpg",
    rating: 5,
  },
  {
    id: "testimonial-2",
    quote: "Suryamtech provided exceptional solar solutions for our manufacturing facility. The installation was completed on time, and the team handled everything from permits to commissioning. Highly recommended for commercial projects.",
    name: "Nitesh Malviya",
    role: "Factory Owner, Bhopal",
    avatar: "/images/testimonials/nitesh-malviya.jpg",
    rating: 5,
  },
  {
    id: "testimonial-3",
    quote: "Suryamtech's commitment to quality shines through in every aspect of their work. From the initial consultation to post-installation support, they exceeded our expectations. The ROI has been fantastic!",
    name: "Tanu Sharma",
    role: "Business Owner, Indore",
    avatar: "/images/testimonials/tanu-sharma.jpg",
    rating: 5,
  },
];

// Get testimonial by ID
export const getTestimonialById = (id: string): Testimonial | undefined => {
  return testimonials.find((testimonial) => testimonial.id === id);
};
