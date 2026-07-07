import { SkillBadge } from "@/components/ui/SkillBadge";

type TechStackProps = {
  items: string[];
};

export function TechStack({ items }: TechStackProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <SkillBadge key={item} label={item} />
      ))}
    </div>
  );
}
