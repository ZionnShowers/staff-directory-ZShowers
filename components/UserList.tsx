"use client";

import { getUsers } from "@/lib/users";
import { Users } from "@/types/users";
import { useEffect, useState } from "react";
import Image from "next/image"

const UserList = () => {
    const [usersList, setUsersList] = useState<Users[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUsers = async () => {
            const data = await getUsers();

            setUsersList(data);
            setLoading(false);
        }

        loadUsers();
    }, []);

    if (loading) {
        return <p className="text-zinc-500">Loading the list... </p>
    }

    if (usersList.length === 0) {
        return <p className="text-zinc-500"> No Users came back</p>
    }

    return (
        <ul className="space-y-2">
            {
                usersList.map((users) => (
                    <li key={users.name} className="flex items-center gap-3 rounded-sm border border-zinc-200 bg-white px-2 py-3">
                        <Image
                            src="/blobmon.png"
                            alt="Profile picture."
                            width={96}
                            height={96}
                            className="h-10 w-10 rounded-sm"

                        />
                        <span className=" font-medium text-zinc-900">{users.name}</span>
                            <div className="flex flex-col items-center ">
                                <p className="font-semibold text-[12px] sm:text-[16px]">Email:</p>
                                <span className="ml-auto rounded-sm bg-zinc-100 px-2 py-1 text-[12px] sm:text-[16px] text-zinc-600">{users.email}</span>
                            </div>
                            <div className="flex flex-col items-center">
                                <p className="font-semibold text-[12px] sm:text-[16px]">Company:</p>
                                <span className="ml-auto rounded-sm bg-zinc-100 px-2 py-1 text-[12px] sm:text-[16px] text-zinc-600">{users.company.name}</span>
                            </div>
                    </li>
                ))
            }
        </ul>
    )
}

export default UserList