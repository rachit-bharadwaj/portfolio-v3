import { Education, Overview, Skills } from "@/components/home";

export default function Home() {
  return (
    <div className="py-5 flex flex-col gap-20">
      <Overview />

      <Skills />

      <Education />
    </div>
  );
}
