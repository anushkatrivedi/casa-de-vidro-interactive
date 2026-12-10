import { CentralLiving } from "@/components/CentralLiving";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { House } from "@/components/House";
import { LeisureSpaces } from "@/components/LeisureSpaces";
import { Manifesto } from "@/components/Manifesto";
import { MapSection } from "@/components/MapSection";
import { Pool } from "@/components/Pool";
import { Record } from "@/components/Record";
import { Spaces } from "@/components/Spaces";
import { Viewing } from "@/components/Viewing";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Manifesto />
        <MapSection />
        <House />
        <CentralLiving />
        <Pool />
        <LeisureSpaces />
        <Spaces />
        <Record />
      </main>
      <Viewing />
    </>
  );
}
