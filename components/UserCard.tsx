import Image from "next/image";

interface UserCardProps {
    name: string;
    email: string;
    company: {
        name: string;
    };
}

const UserCard = ({ name, email, company }: UserCardProps) => {
    return (
        <li className="flex items-center gap-3 rounded-sm border border-zinc-200 bg-white px-2 py-3">
            <Image
                src="/blobmon.png"
                alt="Profile picture."
                width={96}
                height={96}
                className="h-10 w-10 rounded-sm"

            />
            <span className=" font-medium text-zinc-900">{name}</span>
            <div className="flex flex-col items-center ">
                <p className="font-semibold text-[12px] sm:text-[16px]">Email:</p>
                <span className="ml-auto rounded-sm bg-zinc-100 px-2 py-1 text-[12px] sm:text-[16px] text-zinc-600">{email}</span>
            </div>
            <div className="flex flex-col items-center">
                <p className="font-semibold text-[12px] sm:text-[16px]">Company:</p>
                <span className="ml-auto rounded-sm bg-zinc-100 px-2 py-1 text-[12px] sm:text-[16px] text-zinc-600">{company.name}</span>
            </div>
        </li>
    )
}

export default UserCard