import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, SidebarTrigger, SidebarFooter } from '@/components/ui/sidebar';
import Link from 'next/link';
import { Home, BookOpen, ClipboardCheck, Users, FileText, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Logo from '@/components/logo';

export const metadata: Metadata = {
  title: 'SynergyEd',
  description: 'AI-Powered Proactive Tutoring',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&family=Playfair+Display:wght@700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <SidebarProvider>
          <Sidebar>
            <SidebarHeader>
              <div className="flex items-center gap-2">
                <Logo />
                <h1 className="text-xl font-headline font-bold text-foreground">SynergyEd</h1>
              </div>
            </SidebarHeader>
            <SidebarContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <Link href="/" legacyBehavior passHref>
                    <SidebarMenuButton tooltip="Dashboard"><Home /><span>Dashboard</span></SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <Link href="/study-plan" legacyBehavior passHref>
                    <SidebarMenuButton tooltip="Study Plan"><BookOpen /><span>AI Study Plan</span></SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <Link href="/quiz" legacyBehavior passHref>
                    <SidebarMenuButton tooltip="Quiz"><ClipboardCheck /><span>Predictive Quizzes</span></SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                <SidebarMenuItem>
                   <Link href="/study-rooms" legacyBehavior passHref>
                    <SidebarMenuButton tooltip="Study Rooms"><Users /><span>Study Rooms</span></SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <Link href="/assignments" legacyBehavior passHref>
                    <SidebarMenuButton tooltip="Assignments"><FileText /><span>Assignments</span></SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarContent>
            <SidebarFooter>
              <div className="p-2">
                <Button className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg hover:shadow-xl transition-shadow">
                  <Sparkles className="mr-2 h-4 w-4" /> Go Pro
                </Button>
              </div>
              <div className="flex items-center gap-3 p-2 border-t">
                <Avatar>
                  <AvatarImage src="https://placehold.co/40x40.png" alt="User" data-ai-hint="profile picture" />
                  <AvatarFallback>S</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold">Student</span>
                  <span className="text-xs text-muted-foreground">student@synergy.ed</span>
                </div>
              </div>
            </SidebarFooter>
          </Sidebar>
          <SidebarInset>
            <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:hidden">
              <SidebarTrigger />
              <div className="flex items-center gap-2">
                 <Logo />
                <h1 className="text-xl font-headline font-bold text-foreground">SynergyEd</h1>
              </div>
            </header>
            <main className="p-4 sm:p-6 lg:p-8">
              {children}
            </main>
          </SidebarInset>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
