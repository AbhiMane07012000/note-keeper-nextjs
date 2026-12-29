
// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import {
//     Menu,
// } from "lucide-react";

// import { Button, buttonVariants } from "@/components/ui/button";
// import {
//     Sheet,
//     SheetClose,
//     SheetContent,
//     SheetHeader,
//     SheetTitle,
//     SheetTrigger,
// } from "@/components/ui/sheet";

// const navLinks = [
//     { label: "Workspace", href: "#workspace" },
//     { label: "Pastel Themes", href: "#themes" },
//     { label: "Features", href: "#features" },
// ];

// const Navbar = () => {
//     return (
//         <header className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur-xl">
//             <nav
//                 aria-label="Main navigation"
//                 className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
//             >
//                 {/* Logo */}
//                 <Link
//                     href="/"
//                     className="flex items-center gap-2.5"
//                     aria-label="Note Keeper home"
//                 >
//                     <Image
//                         src="/logo/logo.png"
//                         alt="Note Keeper"
//                         width={38}
//                         height={38}
//                         priority
//                         className="rounded-xl"
//                     />

//                     <span className="text-lg font-bold tracking-tight text-foreground">
//                         Note <span className="text-primary">Keeper</span>
//                     </span>
//                 </Link>

//                 {/* Desktop Navigation */}
//                 <div className="hidden items-center gap-8 md:flex">
//                     {navLinks.map((link) => (
//                         <Link
//                             key={link.href}
//                             href={link.href}
//                             className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
//                         >
//                             {link.label}
//                         </Link>
//                     ))}
//                 </div>

//                 {/* Desktop CTA */}
//                 <div className="hidden md:block">
//                     <Button className={buttonVariants({ variant: "default" })}>
//                         <Link href="/workspace">
//                             Open Workspace
//                         </Link>
//                     </Button>
//                 </div>

//                 {/* Mobile Navigation */}
//                 <Sheet>
//                     <SheetTrigger
//                         render={
//                             <Button
//                                 variant="outline"
//                                 size="icon"
//                                 className="rounded-xl md:hidden bg-note-blue"
//                                 aria-label="Open navigation menu"
//                             />
//                         }
//                     >
//                         <Menu className="size-5" />
//                     </SheetTrigger>

//                     <SheetContent
//                         side="right"
//                         className="w-[300px] sm:w-[360px]"
//                     >
//                         <SheetHeader className="border-b pb-5">
//                             <SheetTitle className="flex items-center gap-2 text-left">
//                                 <Image
//                                     src="/logo/logo.png"
//                                     alt="Note Keeper"
//                                     width={38}
//                                     height={38}
//                                     priority
//                                     className="rounded-xl"
//                                 />
//                                 Note Keeper
//                             </SheetTitle>
//                         </SheetHeader>

//                         <div className="flex flex-col items-start gap-5 px-4 py-6">
//                             {navLinks.map((link) => (
//                                 <SheetClose key={link.href}>
//                                     <Link
//                                         href={link.href}
//                                         className="rounded-xl px-4 py-5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
//                                     >
//                                         {link.label}
//                                     </Link>
//                                 </SheetClose>
//                             ))}

//                             <div className="mt-4 border-t pt-5">
//                                 <SheetClose
//                                     nativeButton={false}
//                                     render={
//                                         <Link
//                                             href="/workspace"
//                                             className={buttonVariants({ variant: "default" })}
//                                         />
//                                     }
//                                 >
//                                     Open Workspace
//                                 </SheetClose>
//                             </div>
//                         </div>
//                     </SheetContent>
//                 </Sheet>
//             </nav>
//         </header>
//     );
// };

// export default Navbar;



"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
    { label: "Workspace", href: "/#workspace" },
    { label: "Pastel Themes", href: "/#themes" },
    { label: "Features", href: "/#features" },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
];

const Navbar = () => {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur-xl">
            <nav
                aria-label="Main navigation"
                className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
            >
                {/* Logo */}
                <Link
                    href="/"
                    className="flex items-center gap-2.5"
                    aria-label="Note Keeper home"
                >
                    <Image
                        src="/logo/logo.png"
                        alt="Note Keeper"
                        width={38}
                        height={38}
                        priority
                        className="rounded-xl"
                    />

                    <span className="text-lg font-bold tracking-tight text-foreground">
                        Note <span className="text-primary">Keeper</span>
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-6 lg:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* Desktop CTA */}
                <div className="hidden lg:block">
                    <Button
                        nativeButton={false}
                        render={<Link href="/workspace" />}
                    >
                        Open Workspace
                    </Button>
                </div>

                {/* Mobile Navigation */}
                <Sheet>
                    <SheetTrigger
                        render={
                            <Button
                                variant="outline"
                                size="icon"
                                className="rounded-xl bg-[var(--note-blue)] lg:hidden"
                                aria-label="Open navigation menu"
                            />
                        }
                    >
                        <Menu className="size-5" />
                    </SheetTrigger>

                    <SheetContent
                        side="right"
                        className="w-[300px] sm:w-[360px]"
                    >
                        <SheetHeader className="border-b pb-5">
                            <SheetTitle className="flex items-center gap-2 text-left">
                                <Image
                                    src="/logo/logo.png"
                                    alt="Note Keeper"
                                    width={38}
                                    height={38}
                                    className="rounded-xl"
                                />
                                Note Keeper
                            </SheetTitle>
                        </SheetHeader>

                        <div className="flex flex-col gap-2 px-4 py-6">
                            {navLinks.map((link) => (
                                <SheetClose
                                    key={link.href}
                                    nativeButton={false}
                                    render={
                                        <Link
                                            href={link.href}
                                            className="w-full rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                                        />
                                    }
                                >
                                    {link.label}
                                </SheetClose>
                            ))}

                            <div className="mt-4 border-t pt-5">
                                <SheetClose
                                    nativeButton={false}
                                    render={
                                        <Link
                                            href="/workspace"
                                            className={buttonVariants({
                                                variant: "default",
                                                className: "w-full",
                                            })}
                                        />
                                    }
                                >
                                    Open Workspace
                                </SheetClose>
                            </div>
                        </div>
                    </SheetContent>
                </Sheet>
            </nav>
        </header>
    );
};

export default Navbar;
