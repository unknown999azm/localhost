import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface AvatarStackPerson {
  id: string;
  name: string;
  avatarUrl?: string;
}

interface AvatarStackProps {
  people: AvatarStackPerson[];
  max?: number;
  size?: "sm" | "md";
  className?: string;
}

export function AvatarStack({ people, max = 4, size = "sm", className }: AvatarStackProps) {
  const visible = people.slice(0, max);
  const remaining = people.length - visible.length;
  const sizeClass = size === "sm" ? "size-7" : "size-9";

  return (
    <div className={cn("flex items-center -space-x-2 rtl:space-x-reverse", className)}>
      {visible.map((person) => (
        <Avatar key={person.id} className={cn(sizeClass, "border-2 border-card")}>
          <AvatarImage src={person.avatarUrl} alt={person.name} />
          <AvatarFallback className="text-[10px]">{person.name.slice(0, 2)}</AvatarFallback>
        </Avatar>
      ))}
      {remaining > 0 && (
        <span
          className={cn(
            sizeClass,
            "flex items-center justify-center rounded-full border-2 border-card bg-muted text-[10px] font-medium text-muted-foreground",
          )}
        >
          +{remaining}
        </span>
      )}
    </div>
  );
}
