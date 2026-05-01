
import PageBanner from "../../../shared/ui/PageBanner"
import ServiceCard from "../../../shared/ui/ServiceCard"
import { services } from "../data/services"
import PartnersComponents from "../../../shared/components/Partners/Partners"
import TestimonialsComponents from "../../../shared/components/Testimonials/Testimonials"

export default function Service() {
  return (
    <>
      <PageBanner 
        title="Services"
        currentPage="Services"
      />

      <div className="section py-[8%] relative">
        <div className="grid-col lg:grid-cols-4 gap-10">
          {services.map((service, i) => (
            <div
              key={service.id}
              data-aos="fade-up"
              data-aos-delay={i * 120}
            >
              <ServiceCard 
                id={service.id}
                {...service}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-light">
        <PartnersComponents />
      </div>

      <TestimonialsComponents />
    </>
  )
}
