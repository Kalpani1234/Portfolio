'use client';

import { ThemeToggle } from '@/components';
import { NavBar } from '@/components/ui';
import { Briefcase, FileText, Home as HomeIcon, User } from 'lucide-react';

export default function Home() {
  const navItems = [
    { name: 'Home', url: '#', icon: HomeIcon },
    { name: 'About', url: '#', icon: User },
    { name: 'Publications', url: '#', icon: Briefcase },
    { name: 'Resume', url: '#', icon: FileText },
  ];

  return (
    <>
      <NavBar items={navItems} themeToggle={<ThemeToggle />} />
    </>
  );
}
