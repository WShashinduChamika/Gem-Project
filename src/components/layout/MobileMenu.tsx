'use client';

import Link from 'next/link';
import { User, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from '@/components/ui/sheet';

interface NavLink {
  href: string;
  label: string;
}

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: NavLink[];
}

export default function MobileMenu({ isOpen, onClose, navLinks }: MobileMenuProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent
        side="right"
        className="w-full border-l border-soft-border bg-white sm:max-w-md"
      >
        <SheetHeader className="border-b border-soft-border pb-4">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-2xl font-bold text-primary-blue">
              GEMVERSE
            </SheetTitle>
            <SheetClose asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-text transition-colors hover:text-primary-blue"
              >
                <X className="h-6 w-6" />
                <span className="sr-only">Close</span>
              </Button>
            </SheetClose>
          </div>
        </SheetHeader>

        <div className="mt-8 flex flex-col gap-6">
          {/* Navigation Links */}
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className="group rounded-xl px-4 py-3 text-lg font-medium text-dark-text transition-all duration-300 hover:bg-light-blue-bg hover:text-primary-blue"
              >
                <span className="flex items-center justify-between">
                  {link.label}
                  <span className="text-primary-blue opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    →
                  </span>
                </span>
              </Link>
            ))}
          </nav>

          {/* Divider */}
          <div className="border-t border-soft-border" />

          {/* Login Button */}
          <Button
            className="gem-button-primary w-full"
          >
            <User className="mr-2 h-5 w-5" />
            Login / Sign Up
          </Button>

          {/* Additional Info */}
          <div className="mt-auto pt-8 text-center text-sm text-muted-text">
            <p>Premium Gemstones Collection</p>
            <p className="mt-1">Quality & Trust Since 2020</p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
