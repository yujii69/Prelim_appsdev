import { Button } from "@/components/ui/button";

type CardProps = {
  title: string;
  description: string;
  icon?: string;
  buttonLabel?: string;
  buttonVariant?: "primary" | "secondary" | "tertiary";
};

export function Card({ title, description, icon, buttonLabel, buttonVariant = "primary" }: CardProps) {
  return (
    <div className="group relative bg-white border-2 border-gray-900 p-4 sm:p-6 shadow-[3px_3px_0_0_#111827] sm:shadow-[6px_6px_0_0_#111827] hover:shadow-[2px_2px_0_0_#111827] sm:hover:shadow-[3px_3px_0_0_#111827] hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-150 h-full flex flex-col">
      {icon && (
        <div className="w-12 h-12 flex items-center justify-center text-2xl sm:text-3xl mb-3 bg-indigo-100 border-2 border-gray-900">
          {icon}
        </div>
      )}
      <h2 className="text-lg sm:text-xl font-bold mb-2 text-gray-900">{title}</h2>
      <p className="text-sm sm:text-base text-gray-600 mb-4 flex-1">{description}</p>
      {buttonLabel && <Button variant={buttonVariant}>{buttonLabel}</Button>}
    </div>
  );
}