import { ContactInfo, SocialInfo } from "@/types/infobar";

// icons
import { Locate, Mail, Phone } from "lucide-react";
import { FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { IoLogoGithub } from "react-icons/io5";

export const contactInfo: ContactInfo[] = [
  {
    label: "Email",
    value: "rachitbharadwaj52@gmail.com",
    href: "mailto:rachitbharadwaj52@gmail",
    Icon: Mail,
  },
  {
    label: "Phone",
    value: "+91 7905144331",
    Icon: Phone,
    href: "tel:+91 7905144331",
  },
  {
    label: "Location",
    value: "India",
    Icon: Locate,
    href: "https://www.google.com/maps?q=123+Main+St,+Anytown+USA",
  },
];

export const socialInfo: SocialInfo[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rachitbharadwaj/",
    Icon: FaLinkedinIn,
  },
  {
    label: "GitHub",
    href: "https://github.com/rachit-bharadwaj",
    Icon: IoLogoGithub,
  },
  {
    label: "Twitter",
    href: "https://x.com/rrachiitt",
    Icon: FaXTwitter,
  }
];
