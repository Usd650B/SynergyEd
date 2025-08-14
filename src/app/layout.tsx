
'use client';

import { useState } from 'react';
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, SidebarTrigger, SidebarFooter, SidebarRail, SidebarSeparator, SidebarGroup, SidebarGroupLabel, SidebarMenuAction } from '@/components/ui/sidebar';
import Link from 'next/link';
import { MessageSquare, Plus, User, Share2, CreditCard, Users, LogIn, Trash2, History, PenSquare, BookOpen, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Logo from '@/components/logo';
import { ChatHistoryProvider, useChatHistory } from '@/context/ChatHistoryContext';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ProfileProvider, useProfile } from '@/context/ProfileContext';

function HistoryItems() {
  const { history, deleteHistory } = useChatHistory();

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    deleteHistory(id);
  };

  return (
    <SidebarMenu>
      {history.length > 0 ? history.map((item) => (
        <SidebarMenuItem key={item.id}>
          <Link href={`/?chatId=${item.id}`} className="w-full">
            <SidebarMenuButton size="sm" className="h-auto py-1.5 pr-8">
              <span className="truncate">{item.title}</span>
            </SidebarMenuButton>
          </Link>
          <SidebarMenuAction showOnHover>
            <Button variant="ghost" size="icon" className="h-6 w-6" onClick={(e) => handleDelete(e, item.id)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </SidebarMenuAction>
        </SidebarMenuItem>
      )) : (
        <div className="p-2 text-sm text-muted-foreground">No recent chats</div>
      )}
    </SidebarMenu>
  );
}

function UserProfileDropdown() {
  const { profile } = useProfile();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={profile.avatar || 'https://placehold.co/40x40.png'} alt="User" data-ai-hint="profile picture" />
              <AvatarFallback>{profile.username.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col items-start">
              <span className="text-sm font-semibold">{profile.username}</span>
              <span className="text-xs text-muted-foreground">{profile.email}</span>
            </div>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/profile">Profile</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/pricing">Billing</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
          <DropdownMenuItem>
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&family=Playfair+Display:wght@700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <SidebarProvider>
          <Sidebar collapsible="offcanvas">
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
                  <Link href="/?new=true">
                    <Plus className="mr-2 h-4 w-4" />
                    New Chat
                  </Link>
                </Button>
              </div>
              <SidebarSeparator />
               <SidebarGroup>
                <SidebarGroupLabel className="flex items-center gap-2">
                  <History />
                  <span>Recent</span>
                </SidebarGroupLabel>
                <HistoryItems />
              </SidebarGroup>
               <SidebarSeparator />
              <SidebarMenu className="p-2">
                 <SidebarMenuItem>
                  <Link href="/">
                    <SidebarMenuButton tooltip="Q&A">
                      <MessageSquare /><span>Q&A</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <Link href="/quiz">
                    <SidebarMenuButton tooltip="Predictive Quizzes">
                      <PenSquare /><span>Predictive Quizzes</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <Link href="/assignments">
                    <SidebarMenuButton tooltip="Assignment Helper">
                      <LayoutDashboard /><span>Assignment Helper</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <Link href="/study-plan">
                    <SidebarMenuButton tooltip="AI Study Plan">
                      <BookOpen /><span>AI Study Plan</span>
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
            </SidebarFooter>
             <SidebarRail />
          </Sidebar>
          <SidebarInset>
            <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm">
              <SidebarTrigger />
              <div className="flex items-center gap-2">
                 <Logo />
                <h1 className="text-xl font-headline font-bold text-foreground">SynergyEd</h1>
              </div>
              <div className="ml-auto">
                <UserProfileDropdown />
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


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ChatHistoryProvider>
      <ProfileProvider>
        <AppLayout>{children}</AppLayout>
      </ProfileProvider>
    </ChatHistoryProvider>
  );
}
