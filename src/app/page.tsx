import Header from "@/app/components/layout/Header";
import Hero from "@/app/components/Hero";
import PopularJobs from "@/app/components/PopularJobs";
import HowItWorks from "@/app/components/HowItWorks";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
       <Hero />
      <PopularJobs />
      <HowItWorks /> 
    </main>
  );
}
