import { DollarSign,Euro,Bitcoin,Landmark,Briefcase,BookOpen,Users, LucideIcon } from "lucide-react";

export interface CategoryCardProps {
  icon: LucideIcon;
  label: string;
  className?: string;
}
export const categoryCardData: CategoryCardProps[] = [
  {
    icon: DollarSign,
    label: "FOREX",
  },
  {
    icon: Euro, 
    label: "EUROPE",
  },
  {
    icon: Bitcoin,
    label: "CRYPTO",
  },
  {
    icon: Landmark,
    label: "BANKING",
  },
  {
    icon: Briefcase,
    label: "BUSINESS",
  },
  {
    icon: BookOpen,
    label: "EDUCATION",
  },
  {
    icon: Users,
    label: "COMMUNITY",
  },
];