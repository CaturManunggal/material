import { cn } from "@/lib/utils";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

interface FormInput extends React.ComponentProps<"input"> {
  label?: string;
  error?: string | undefined | null | string[];
  parentClassName?: string;
}

export const FormInput = ({
  label,
  error,
  parentClassName,
  ...props
}: FormInput) => {
  return (
    <div className={cn("space-y-2", parentClassName)}>
      <Label>{label ?? ""}</Label>
      <Input {...props} />
      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
};
