import { contactInfo, socialInfo } from "@/constants/infobar";
import { images } from "@/public/images";
import Image from "next/image";
import Link from "next/link";

export default function Infobar() {
  return (
    <section className="bg-primary p-3 rounded-lg border-gray-700 border flex flex-col gap-7 w-fit lg:h-full">
      {/* upper row of objects */}
      <div className="flex items-center gap-5 lg:flex-col">
        <Link
          href="/"
          className="bg-dark-100 rounded-lg p-5 w-44 aspect-square"
        >
          <Image
            src={images.avatar}
            alt="avatar"
            width={500}
            height={500}
            className="h-fit w-full rounded-full"
          />
        </Link>

        <div className="flex flex-col gap-2">
          <p className="text-4xl font-bold">Rachit Bharadwaj</p>
          <span className="bg-purplish/10 text-purplish p-1.5 rounded-lg w-fit">
            Software Engineer
          </span>
        </div>
      </div>

      <hr className="hr" />

      {/* middle row of objects */}
      <div className="flex flex-col gap-3">
        {contactInfo.map(({ label, value, Icon, href }) => (
          <div key={label} className="flex gap-5 items-center">
            <div className="bg-purplish/10 p-2 rounded-lg">
              {Icon && <Icon className="text-purplish" />}
            </div>

            <div>
              <p className="uppercase text-sm text-gray-500">{label}</p>
              <Link href={href}>{value}</Link>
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
            className="bg-dark-100 p-2 rounded-lg hover:scale-110 transition-all duration-300"
          >
            {Icon && <Icon className="h-7 w-7" />}
          </Link>
        ))}
      </div>
    </section>
  );
}
