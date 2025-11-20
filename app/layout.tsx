import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Thanos Snap Button",
    description: "A button that disintegrates like Thanos snap",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className="antialiased" suppressHydrationWarning>{children}</body>
        </html>
    );
}
