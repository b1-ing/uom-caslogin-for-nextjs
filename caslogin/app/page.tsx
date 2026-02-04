"use client"

import Link from "next/link";
import {LogIn, LogOut} from "lucide-react";
import {useEffect, useState} from "react";
import { usePathname } from "next/navigation";



export type AuthData = {
    authenticated: boolean;
    username: string | null;
    fullname: string | null;
};



export default function Home() {
    const [auth, setAuthentication] = useState<AuthData>({
        authenticated: false,
        username: null,
        fullname: null,
    });
    const pathname = usePathname() ?? "/";
    const [redirectUrl, setRedirectUrl] = useState<string>("");

    useEffect(() => {
        const fetchSession = async () => {
            try {
                const res = await fetch("/api/session", {
                    credentials: "include",
                });
                const data = await res.json();
                if (data.auth) {
                    setAuthentication({
                        authenticated: true,
                        username: data.user.username ?? null,
                        fullname: data.user.fullname ?? null,
                    });
                } else {
                    setAuthentication({
                        authenticated: false,
                        username: null,
                        fullname: null,
                    });
                }
            } catch (e) {
                console.error("Failed to fetch session", e);
            }
        };
        fetchSession();
    }, []);

    useEffect(() => {
        if (typeof window !== "undefined") {
            setRedirectUrl(encodeURIComponent(window.location.href));
        }
    }, []);

    const logout = () => {
        window.location.href = "/api/logout";
    };



    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            {!auth.authenticated ? (
                <div className="flex flex-col items-center gap-3 rounded-md bg-white p-4 shadow dark:bg-zinc-900">
                <Link
                    href={`/login?redirect=${encodeURIComponent(pathname)}`}
                    className="flex items-center gap-2 rounded-md px-4 py-2 text-sm hover:bg-gray-100"
                >
                    <LogIn className="h-4 w-4" />
                    <span>Login</span>
                </Link>
                </div>
            ) : (
                <div className="flex flex-col items-center gap-3 rounded-md bg-white p-4 shadow dark:bg-zinc-900">
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                        Signed in as
                    </p>

                    <p className="text-base font-medium text-gray-900 dark:text-gray-100">
                        Name: {decodeURIComponent(auth.fullname?? "invalid name")}
                    </p>

                    <p className="text-base font-medium text-gray-900 dark:text-gray-100">
                        Pseudo-username: {auth.username}
                    </p>

                    <button
                        onClick={logout}
                        className="flex w-full items-center justify-center gap-2 rounded-md px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-zinc-800"
                    >
                        <LogOut className="h-4 w-4" />
                        <span>Logout</span>
                    </button>
                </div>
            )}
        </div>
    );

}
