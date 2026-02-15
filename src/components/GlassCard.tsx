import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
    children: ReactNode;
    className?: string;
}

export default function GlassCard({ children, className }: GlassCardProps) {
    return (
        <div className={cn("clay-card p-10 rounded-[40px]", className)}>
            {children}
        </div>
    );
}
