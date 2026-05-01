import PartnersComponents from "../../../shared/components/Partners/Partners";
import TeamComponents from "../../../shared/components/Team/Team";
import TestimonialsComponents from "../../../shared/components/Testimonials/Testimonials";
import VisionComponents from "../../../shared/components/Vision/Vision";
import PageBanner from "../../../shared/ui/PageBanner";
import AboutComponents from "../components/About/About";
import WhyChooseUsComponents from "../components/WhyChooseUs/WhyChooseUs";

export default function About() {
  return (
    <>
      <PageBanner 
        title="About Us"
        currentPage="About"
      />
      
      <AboutComponents />
      <PartnersComponents />
      <VisionComponents />
      <WhyChooseUsComponents />
      <TeamComponents />
      <TestimonialsComponents />

    </>
  )
}
