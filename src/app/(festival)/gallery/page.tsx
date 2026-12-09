import type { Metadata } from "next";
import { FestivalHeading } from "@/components/shared/FestivalHeading";
import { MemoryOrbit } from "@/components/gallery/MemoryOrbit";
import "./memory-orbit.css";

export const metadata: Metadata = { title: "Memory Orbit" };

export default function Gallery() {
  return <>
    <FestivalHeading title="Memory Orbit"><p>A panoramic preview of the festival archive. The images and archive years are illustrative placeholders.</p></FestivalHeading>
    <MemoryOrbit />
  </>;
}
