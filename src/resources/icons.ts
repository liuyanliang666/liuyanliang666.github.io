import type { IconType } from "react-icons";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import {
  HiEnvelope,
  HiOutlineDocument,
  HiOutlineGlobeAsiaAustralia,
  HiOutlineLink,
} from "react-icons/hi2";

/**
 * Icons that content.tsx can refer to by name: social links, publication
 * links and skill tags. To use another, import it from react-icons and add it.
 */
export const iconLibrary: Record<string, IconType> = {
  github: FaGithub,
  email: HiEnvelope,
  linkedin: FaLinkedin,
  x: FaXTwitter,
  globe: HiOutlineGlobeAsiaAustralia,
  document: HiOutlineDocument,
  openLink: HiOutlineLink,
};

export type IconLibrary = typeof iconLibrary;
export type IconName = keyof IconLibrary;
