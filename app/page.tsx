import rawData from "@/data/templates.json";
import type { NestoraTemplateData } from "@/types/templates.types";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { PropertiesSection } from "@/components/sections/PropertiesSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

const templateData: NestoraTemplateData = rawData;
const sectionData = templateData.categories.RealEstate.sections;
const commonData = templateData.common;

/*
  One landing page. Each section's id (templates.json) matches the menu and footer links ("#about" → id="about");
  the hero's search filters the property listings, and the "Contact Us" button leads to the enquiry form (#contact).
*/
export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection data={sectionData.Hero?.variants?.RealEstateHero1} />
      <AboutSection data={sectionData.About?.variants?.RealEstateAbout1} />
      <PropertiesSection data={sectionData.Properties?.variants?.RealEstateProperties1} />
      <ServicesSection data={sectionData.Services?.variants?.RealEstateServices1} />
      <GallerySection data={sectionData.Gallery?.variants?.RealEstateGallery1} />
      <TestimonialsSection data={sectionData.Testimonials?.variants?.RealEstateTestimonials1} />
      <FaqSection data={sectionData.Faq?.variants?.RealEstateFaq1} company={commonData.company} />
      <ContactSection
        data={sectionData.Contact?.variants?.RealEstateContact1}
        form={sectionData.EnquiryForm?.variants?.RealEstateEnquiryForm1}
        company={commonData.company}
      />
    </main>
  );
}
