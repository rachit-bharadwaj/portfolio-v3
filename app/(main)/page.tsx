import { Education, Overview, Skills } from "@/components/home";

export default function Home() {
  return (
    <div className="page">
      <Overview />

      <Skills />

      <Education />
    </div>
  );
}
