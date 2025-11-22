import type { LucideProps } from "lucide-react";
import type { ForwardRefExoticComponent, RefAttributes } from "react";
import type { IconType } from "react-icons";

export interface TypewriteSettings {
  typewritePhrases: string[];
  typewriteDelay: number;
  typewriteDeleteDelay: number;
  typewriteCursorBlinkDelay: number;
  typewriteCursor: string;
}

export interface ContactInfo {
  title: string;
  text?: string;
  link?: string;
  icon:
    | (ForwardRefExoticComponent<Omit<LucideProps, "ref">> &
        RefAttributes<SVGSVGElement>)
    | IconType;
}

export interface SkillInfo {
  title: string;
  icon:
    | (ForwardRefExoticComponent<Omit<LucideProps, "ref">> &
        RefAttributes<SVGSVGElement>)
    | IconType;
  color: string;
}

export interface Passion {
  icon:
    | (ForwardRefExoticComponent<Omit<LucideProps, "ref">> &
        RefAttributes<SVGSVGElement>)
    | IconType;
  title: string;
  description: string;
}
