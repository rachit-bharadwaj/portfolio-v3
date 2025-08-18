import { ContactInfo, SocialInfo } from "@/types/infobar";

// icons
import { Locate, Mail, Phone, FileText } from "lucide-react";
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
    label: "Location",
    value: "India",
    Icon: Locate,
    href: "https://www.google.com/maps/place/India/@21.0680074,82.7525294,5z/data=!3m1!4b1!4m6!3m5!1s0x30635ff06b92b791:0xd78c4fa1854213a6!8m2!3d20.593684!4d78.96288!16zL20vMDNyazA?entry=ttu&g_ep=EgoyMDI1MDEyMi4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    label: "Resume",
    value: "View Resume",
    href: "/RachitBharadwaj - Resume.pdf",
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
