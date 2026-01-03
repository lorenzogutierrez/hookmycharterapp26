import { AuthProvider } from '@/context/AuthContext';
import Head from 'next/head';
import Link from "next/link";

export default function RootLayout(
    {children}: Readonly<{
        children: React.ReactNode;
    }>) {
    return (
        <html>
            <Head>
                <Link
                    href="https://fonts.googleapis.com/css2?family=Inter&display=swap"
                    rel="stylesheet"
                />
            </Head>
            <body>
                <AuthProvider>{children}</AuthProvider>
            </body>
        </html>
    );
}
