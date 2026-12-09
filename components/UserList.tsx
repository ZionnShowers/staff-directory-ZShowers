"use client";

import { getUsers } from "@/lib/users";
import { Users } from "@/types/users";
import { useEffect, useState } from "react";
import Image from "next/image"
import UserCard from "./UserCard";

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
                usersList.map((user) => (
                    <UserCard key={user.name} name={user.name} company={user.company} email={user.email}/>
                ))
            }
        </ul>
    )
}

export default UserList