import { client } from "@/lib/sanity";
import {
  workProjectsQuery,
  testimonialsQuery,
  blogPostsQuery,
  faqQuery,
  methodStepsQuery,
  servicesQuery,
} from "@/lib/queries";

import Nav                from "@/components/Nav";
import Hero               from "@/components/Hero";
import Marquee            from "@/components/Marquee";
import AboutIntro         from "@/components/AboutIntro";
import WorkGrid           from "@/components/WorkGrid";
import MethodSection      from "@/components/MethodSection";
import ServicesSection    from "@/components/ServicesSection";
import PartnershipSection from "@/components/PartnershipSection";
import PressSection       from "@/components/PressSection";
import Testimonials       from "@/components/Testimonials";
import FaqSection         from "@/components/FaqSection";
import ENCsider           from "@/components/ENCsider";
import ContactSection     from "@/components/ContactSection";
import Footer             from "@/components/Footer";

export default async function Page() {
  const [projects, testimonials, posts, faqItems, steps, services] =
    await Promise.all([
      client.fetch(workProjectsQuery),
      client.fetch(testimonialsQuery),
      client.fetch(blogPostsQuery),
      client.fetch(faqQuery),
      client.fetch(methodStepsQuery),
      client.fetch(servicesQuery),
    ]);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <AboutIntro />
        <WorkGrid        projects={projects} />
        <MethodSection   steps={steps} />
        <ServicesSection services={services} />
        <PartnershipSection />
        <PressSection />
        <Testimonials    testimonials={testimonials} />
        <FaqSection      items={faqItems} />
        <ENCsider        posts={posts} />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
