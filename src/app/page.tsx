import { Hero } from "@/components/sections/Hero";
import { ProductCatalog } from "@/components/sections/ProductCatalog";
import { Calculator } from "@/components/sections/Calculator";
import { Portfolio } from "@/components/sections/Portfolio";
import { SocialProof } from "@/components/sections/SocialProof";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Hero />
      <ProductCatalog />
      <Portfolio />
      <Calculator />
      <SocialProof />
    </main>
  );
}
