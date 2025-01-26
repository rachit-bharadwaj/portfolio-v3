import { Education, Overview } from "@/components/home";

export default function Home() {
  return (
    <div className="py-5 flex flex-col gap-20">
      <Overview />

      <Education />
    </div>
  );
}
