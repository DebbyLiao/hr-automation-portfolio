import Herosection from "@/component/home/Herosection";
import Highlight from "@/component/home/Highlight";
import WhyChoose from "@/component/home/WhyChoose";
import Milestone from "@/component/home/Milestone";
import Project from "@/component/home/Project";

export default function Home() {
  return (
    <div>
      <Herosection />
      <Highlight />
      <WhyChoose />
      <Milestone />
      <Project />
    </div>
  );
}
