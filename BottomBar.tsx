'use client';

import hookSvg from "../public/images/icons/hook.svg";
import hookActiveSvg from "../public/images/icons/hook_active.svg";
import messageSvg from "../public/images/icons/message.svg";
import messageActiveSvg from "../public/images/icons/message_active.svg";
import profileSvg from "../public/images/icons/profile.svg";
import profileActiveSvg from "../public/images/icons/profile_active.svg";
import supportSvg from "../public/images/icons/support.svg";
import supportActiveSvg from "../public/images/icons/support.svg";
import Image from "next/image";
import {usePathname, useRouter} from "next/navigation";
import Link from "next/link";
import {useEffect, useState} from "react";
import { useAuth } from '@/context/AuthContext';
import {doc, getDoc} from "firebase/firestore";
import {db} from "@/lib/firebase";

export default function BottomBar() {
    const pathName = usePathname();
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [Role, setRole] = useState('');
    const router = useRouter();

    useEffect(() => {
        const fetchUserData = async () => {
            if (user) {
                const userRef = doc(db, 'users', user.uid);
                const userSnap = await getDoc(userRef);
                if (userSnap.exists()) {
                    const userData = userSnap.data();
                    setRole(userData.role);
                    setLoading(false);
                } else {
                    console.log("No such user document.");
                }
            } else {
                console.log("No such user document.");
            }
        }

        fetchUserData().then();
    }, [user]);

    const goProfile = () => {
        if(!loading) {
            if(Role == "angler") {
                router.push('/angler-profile');
            } else {
                router.push('/captain-profile');
            }
        }
    };

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white text-black flex justify-around py-3 shadow-2xl z-10 rounded-tl-2xl rounded-tr-2xl">
            <Link href="/main" className="flex flex-col items-center text-sm gap-1">
                <Image
                    priority
                    src={ pathName == '/main' ? hookActiveSvg : hookSvg }
                    alt="hook.svg"
                    width={26}
                    height={24}
                />
                <span className={ pathName == '/main' ? "text-blue-500" : "" }>Booking</span>
            </Link>
            <button
                className="flex flex-col items-center text-sm gap-1"
                onClick={ goProfile }
            >
                <Image
                    src={ pathName == '/captain-profile' || pathName == '/angler-profile' ? profileActiveSvg : profileSvg }
                    alt="profile.svg"
                    width={24}
                    height={24}/>
                <span className={ pathName == '/captain-profile' || pathName == '/angler-profile' ? "text-blue-500" : "" }>Profile</span>
            </button>
            <div className="flex flex-col items-center text-sm gap-1">
                <Image
                    src={ pathName == '/message' ? messageActiveSvg: messageSvg }
                    alt="message.svg"
                    width={27}
                    height={24}/>
                <span>Message</span>
            </div>
            <div className="flex flex-col items-center text-sm gap-1">
                <Image
                    src={ pathName == '/support' ? supportActiveSvg : supportSvg }
                    alt="contact.svg"
                    width={24}
                    height={24}/>
                <span>Contact</span>
            </div>
        </div>
    );
}