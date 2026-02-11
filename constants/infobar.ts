import { ContactInfo, SocialInfo } from "@/types/infobar";

// icons
import { FileText, Mail, Phone } from "lucide-react";
import { FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { IoLogoGithub } from "react-icons/io5";

export const contactInfo: ContactInfo[] = [
  {
    label: "Email",
    value: "rachitbharadwaj52@gmail.com",
    href: "mailto:rachitbharadwaj52@gmail.com",
    Icon: Mail,
  },
  {
    label: "Phone",
    value: "+91 7905144331",
    Icon: Phone,
    href: "tel:+91 7905144331",
  },
  {
    label: "Resume",
    value: "View Resume",
    href: "/Rachit Bharadwaj - Resume.pdf",
    Icon: FileText,
  },
];

export const socialInfo: SocialInfo[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rachitbharadwaj",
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
  },
];
