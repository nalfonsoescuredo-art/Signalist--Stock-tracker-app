import Link from "next/link";
import Image from "next/image";
import NavItems from "@/components/NavItems";
import UserDropdown from "@/components/UserDropdown";

const Header = () => {
    return (
        <header className="sticky top-0 header">
            <div className="container header-wrapper flex items-center justify-between">
                <Link href="/" className="flex items-center gap-0">
                    <Image
                        src="/assets/icons/logo-v2.png"
                        alt="Stoxify logo"
                        width={160}
                        height={160}
                        className="-ml-2 -mt-3 -mr-6 h-20 w-20 object-contain"
                        priority
                    />
                    <span className="text-xl font-bold tracking-tight text-white">
                        Stoxify
                    </span>
                </Link>
                <nav className="hidden sm:block">
                    <NavItems />
                </nav>
                <UserDropdown />
            </div>
        </header>
    );
};

export default Header;