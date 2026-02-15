"use client";

import { usePathname } from "next/navigation";

export default function ConditionalLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    // Pages without sidebar
    const noSidebarPages = ["/", "/login", "/signup"];
    const hasSidebar = !noSidebarPages.includes(pathname);

    return (
        <main className={`flex-1 ${hasSidebar ? "pl-72" : ""}`}>
            {children}
        </main>
    );
}
