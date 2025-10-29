import { Mail } from "lucide-react";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-0 rounded-sm bg-gradient-to-br from-orange-500 to-orange-600 transform rotate-45"></div>
      <div className="relative flex items-center justify-center h-full w-full">
        <Mail className="h-4 w-4 text-white" />
      </div>
    </div>
  );
}