import { contactInfo, socialInfo } from "@/constants/infobar";
import { images } from "@/public/images";
import Image from "next/image";
import Link from "next/link";

export default function Infobar() {
  return (
    <section className="bg-primary p-5 rounded-xl border-gray-700 border flex flex-col gap-7 w-fit lg:h-full overflow-y-auto overflow-x-hidden">
      {/* upper row of objects */}
      <div className="flex items-center gap-5 lg:flex-col lg:items-start">
        <Link href="/" className="bg-dark-100 rounded-xl w-36 aspect-square p-2">
          <Image
            src={images.me3}
            alt="avatar"
            width={500}
            height={500}
            className="h-fit w-full rounded-xl"
          />
        </Link>

        <div className="flex flex-col gap-2">
          <div className="text-4xl font-bold lg:text-5xl">
            Rachit <span className="text-purplish">Bharadwaj</span>
          </div>
          <span className="badge w-fit">Software Engineer</span>
        </div>
      </div>

      <hr className="hr" />

      {/* middle row of objects */}
      <div className="flex flex-col gap-3 lg:gap-7">
        {contactInfo.map(({ label, value, Icon, href }) => (
          <div key={label} className="flex gap-5 items-center">
            <div className="bg-purplish/10 p-2 rounded-xl">
              {Icon && <Icon className="text-purplish" />}
            </div>

            <div>
              <p className="uppercase text-sm text-gray-500">{label}</p>
              <Link target="_blank" href={href}>
                {value}
              </Link>
            </div>
          </div>
        ))}
      </div>

      <hr className="hr" />

      {/* middle row of objects */}
      <div className="flex gap-3">
        {socialInfo.map(({ Icon, href }) => (
          <Link
            key={href}
            href={href}
            target="_blank"
            className="bg-dark-100 p-2 rounded-xl hover:scale-110 transition-all duration-300"
          >
            {Icon && <Icon className="h-7 w-7" />}
          </Link>
        ))}
      </div>
    </section>
  );
}
