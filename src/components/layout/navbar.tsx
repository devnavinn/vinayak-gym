"use client";
import React from "react";
import Link from "next/link";
import { v4 as uuidv4 } from "uuid";
import { MenuIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Anek_Bangla } from "next/font/google";
import { navLinks, NavLink } from "@/constant";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet";
import Image from "next/image";
const anek_bangla = Anek_Bangla({
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  subsets: ["latin"],
  display: "swap",
});
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  return (
    <header className="sticky top-0 inset-x-0 px-5 py-2 z-20 bg-background">
      <nav className=" max-w-7xl mx-auto flex justify-between items-center">
        <Link href={`/`} className="flex items-center">
          <Image src="/logo.jpeg" alt="crowplan logo" width={50} height={50} />
          <span
            className={`ml-2 text-2xl md:text-3xl font-bold ${anek_bangla.className}`}
          >
            Vinayak
          </span>
        </Link>
        <ul className="hidden lg:flex flex-row space-x-2 items-center">
          {navLinks.map((link: NavLink) => (
            <li key={uuidv4()}>
              <Link
                className="p-2 rounded text-gray-700 dark:text-secondary hover:text-primary font-medium"
                key={uuidv4()}
                href={link.href}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/sign-in" className="w-full bg-primary ">
              <Button variant="outline"> Sign</Button>
            </Link>
          </li>
        </ul>
        <div className="lg:hidden">
          <Button
            onClick={() => setIsMenuOpen(true)}
            size="icon"
            variant={"outline"}
          >
            <MenuIcon size={24} />
          </Button>
        </div>
        <MobileMenu isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />
      </nav>
    </header>
  );
};

export default Navbar;

// mobile menu
interface MobileMenuProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const MobileMenu = ({ isOpen, setIsOpen }: MobileMenuProps) => {
  return (
    <Sheet open={isOpen} onOpenChange={() => setIsOpen(false)}>
      <SheetContent side="right">
        <>
          <SheetHeader>
            <SheetTitle>Vinayak</SheetTitle>
          </SheetHeader>
          <ul className="flex flex-col space-y-4 justify-center items-center my-4">
            {navLinks.map((link: NavLink) => (
              <li key={uuidv4()}>
                <SheetClose asChild>
                  <Link
                    className="p-2 rounded text-gray-700 dark:text-secondary hover:text-primary font-medium"
                    href={link.href}
                  >
                    {link.label}
                  </Link>
                </SheetClose>
              </li>
            ))}
          </ul>
          <SheetFooter>
            <SheetClose asChild>
              <Link href="/sign-in" className="w-full bg-primar">
                <Button variant="outline"> Sign</Button>
              </Link>
            </SheetClose>
          </SheetFooter>
        </>
      </SheetContent>
    </Sheet>
  );
};
