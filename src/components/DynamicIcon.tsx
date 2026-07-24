import React from "react";
import * as Icons from "lucide-react";

interface DynamicIconProps {
  name: string;
  className?: string;
}

export default function DynamicIcon({ name, className = "w-6 h-6" }: DynamicIconProps) {
  const IconComponent = (Icons as any)[name] || Icons.Stethoscope;
  return <IconComponent className={className} />;
}
