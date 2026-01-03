'use client';

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import "./globals.css";



export default function HomePage() {
    const router = useRouter();

    useEffect(() => {
        router.replace("/main");
    }, [router])

    return (
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-900"></div>
    )
}
