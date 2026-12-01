import rawData from "@/data/templates.json";
import type { EducationTemplateData } from "@/types/templates.types";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { CoursesSection } from "@/components/sections/CoursesSection";
import { WhySection } from "@/components/sections/WhySection";
import { FacultySection } from "@/components/sections/FacultySection";
import { HiringSection } from "@/components/sections/HiringSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

const templateData: EducationTemplateData = rawData;
const sectionData = templateData.categories.Education.sections;

/*
  One landing page built from the EduRise design. The course cards and the admissions banner lead to the contact form.
  Each section's id (templates.json) matches the header and footer links ("#about" → id="about").
*/
export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection data={sectionData.Hero?.variants?.EducationHero1} />
      <AboutSection data={sectionData.About?.variants?.EducationAbout1} />
      <CoursesSection data={sectionData.Courses?.variants?.EducationCourses1} />
      <WhySection data={sectionData.Why?.variants?.EducationWhy1} />
      <FacultySection data={sectionData.Faculty?.variants?.EducationFaculty1} />
      <HiringSection data={sectionData.Hiring?.variants?.EducationHiring1} />
      <FaqSection data={sectionData.Faq?.variants?.EducationFaq1} />
      <ContactSection
        data={sectionData.Contact?.variants?.EducationContact1}
        form={sectionData.ContactForm?.variants?.EducationContactForm1}
      />
    </main>
  );
}
