'use client';

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import NavItems from "@/components/NavItems";

interface UserDropdownProps {
    user?: {
        name?: string;
        email?: string;
    };
    _initialStocks?: Record<string, unknown>[];
}

const UserDropdown = ({
                          user = { name: 'John', email: 'contact@jsmastery.com' },
                      }: UserDropdownProps) => {
    const router = useRouter();

    const handleSignOut = async () => {
        router.push("/sign-in");
    };

    const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email || user?.name || 'John'}`;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-3 text-gray-400 hover:text-yellow-500">
                    <Avatar className="h-8 w-8">
                        <AvatarImage src={avatarUrl} alt={user?.name} />
                        <AvatarFallback className="bg-yellow-500 text-yellow-900 text-sm font-bold">
                            {user?.name ? user.name[0] : 'U'}
                        </AvatarFallback>
                    </Avatar>
                    <div className="hidden md:flex flex-col items-start">
                        <span className="text-base font-medium text-gray-400">
                            {user?.name}
                        </span>
                    </div>
                </Button>
            </DropdownMenuTrigger>

            {/* Le añadimos min-w-[260px] p-3 para darle más espacio horizontal */}
            <DropdownMenuContent className="text-gray-400 min-w-[260px] p-3">
                <DropdownMenuLabel>
                    <div className="flex relative items-center gap-3 py-1">
                        <Avatar className="h-10 w-10 flex-shrink-0">
                            <AvatarImage src={avatarUrl} alt={user?.name} />
                            <AvatarFallback className="bg-yellow-500 text-yellow-900 text-sm font-bold">
                                {user?.name ? user.name[0] : 'U'}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col overflow-hidden">
                            <span className="text-base font-medium text-gray-400 truncate">
                                {user?.name}
                            </span>
                            <span className="text-sm text-gray-500 truncate">
                                {user?.email}
                            </span>
                        </div>
                    </div>
                </DropdownMenuLabel>

                <DropdownMenuSeparator className="bg-gray-600"/>

                <DropdownMenuItem onClick={handleSignOut} className="text-gray-100 text-md font-medium focus:bg-transparent focus:text-yellow-500 transition-colors cursor-pointer">
                    <LogOut className="h-4 w-4 mr-2 hidden sm:block" />
                    Logout
                </DropdownMenuItem>

                <DropdownMenuSeparator className="hidden sm:block bg-gray-600"/>

                <nav className="sm:hidden">
                    <NavItems />
                </nav>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default UserDropdown;