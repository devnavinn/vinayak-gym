"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { v4 as uuidv4 } from "uuid";
import { MenuIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Anek_Bangla } from "next/font/google";
import { navLinks } from "@/constant";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet";

const anek_bangla = Anek_Bangla({
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  subsets: ["latin"],
  display: "swap",
});
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  return (
    <header className="sticky top-0 inset-x-0 p-5 z-20 bg-background">
      <nav className=" max-w-7xl mx-auto flex justify-between">
        <Link href={`/`} className="flex items-center">
          {/* <Image
            src="/assets/logo.svg"
            alt="crowplan logo"
            width={32}
            height={32}
          /> */}
          <span
            className={`ml-2 text-2xl md:text-3xl font-bold ${anek_bangla.className}`}
          >
            Vinayak
          </span>
        </Link>
        <ul className="hidden lg:flex flex-row space-x-2 items-center">
          {navLinks.map((link: any) => (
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
            <Button className="bg-primary text-white">Register</Button>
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
      <SheetContent side={"right"}>
        <SheetTitle>
          <h3>Vinayak</h3>
        </SheetTitle>
        <ul className="flex flex-col space-y-4 justify-center items-center my-4">
          {navLinks.map((link: any) => (
            <li key={uuidv4()}>
              <SheetClose asChild>
                <Link
                  className="p-2 rounded text-gray-700 dark:text-secondary hover:text-primary font-medium"
                  key={uuidv4()}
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
            <Button className="w-full bg-primary text-white">Register</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
