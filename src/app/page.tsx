import { Faq } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { Problem } from "@/components/home/problem";
import { BlogPreview, FinalCta, ServicesPreview, Stats, Technologies } from "@/components/home/sections";
import { Solution } from "@/components/home/solution";
import { Testimonials } from "@/components/home/testimonials";

export default function Home() {
  return (
    <div className="bg-white">
      <Hero />
      <Problem />
      <Solution />
      <ServicesPreview />
      <Technologies />
      <Stats />
      <Testimonials />
      <Faq />
      <BlogPreview />
      <FinalCta />
    </div>
  );
}
