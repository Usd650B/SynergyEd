import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, SidebarTrigger, SidebarFooter, SidebarRail } from '@/components/ui/sidebar';
import Link from 'next/link';
import { MessageSquare, Plus, User, Share2, CreditCard, Users, LogIn } from 'lucide-react';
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
          <Sidebar collapsible="icon">
            <SidebarHeader className="p-0">
              <div className="flex items-center justify-between p-2">
                <div className="flex items-center gap-2">
                  <Logo />
                  <h1 className="text-xl font-headline font-bold text-foreground">SynergyEd</h1>
                </div>
              </div>
            </SidebarHeader>
            <SidebarContent>
              <div className="p-2">
                <Button className="w-full" asChild>
                  <Link href="/">
                    <Plus className="mr-2 h-4 w-4" />
                    New Chat
                  </Link>
                </Button>
              </div>
              <SidebarMenu className="p-2">
                <SidebarMenuItem>
                  <Link href="/">
                    <SidebarMenuButton tooltip="Q&A">
                      <MessageSquare /><span>Q&A</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <Link href="/study-rooms">
                    <SidebarMenuButton tooltip="Study Rooms">
                      <Users /><span>Study Rooms</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <Link href="/profile">
                    <SidebarMenuButton tooltip="Profile">
                      <User /><span>Profile</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <Link href="/sharing">
                    <SidebarMenuButton tooltip="Share Q&A">
                      <Share2 /><span>Share Q&A</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <Link href="/pricing">
                    <SidebarMenuButton tooltip="Subscription">
                      <CreditCard /><span>Subscription</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarContent>
            <SidebarFooter>
               <SidebarMenu className="p-2">
                 <SidebarMenuItem>
                  <Link href="/login">
                    <SidebarMenuButton tooltip="Login">
                      <LogIn /><span>Login</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              </SidebarMenu>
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
             <SidebarRail />
          </Sidebar>
          <SidebarInset>
            <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm">
              <SidebarTrigger className="md:hidden" />
              <div className="flex items-center gap-2">
                 <Logo />
                <h1 className="text-xl font-headline font-bold text-foreground">SynergyEd</h1>
              </div>
            </header>
            <main className="h-[calc(100vh-4rem)]">
              {children}
            </main>
          </SidebarInset>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
