
'use client';

import { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUp, Paperclip, Send, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';

type ChatMessage = {
  user: string;
  avatar: string;
  message: string;
  time: string;
};

export default function StudyRoomsPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { user: 'Alex', avatar: 'https://placehold.co/40x40.png?text=A', message: 'Hey everyone! I\'m struggling with this calculus problem. Anyone good with derivatives?', time: '10:30 AM' },
    { user: 'Brenda', avatar: 'https://placehold.co/40x40.png?text=B', message: 'I can help! Which part is giving you trouble?', time: '10:31 AM' },
    { user: 'You', avatar: 'https://placehold.co/40x40.png', message: 'It\'s the chain rule. I attached the problem statement.', time: '10:32 AM' },
     { user: 'Chris', avatar: 'https://placehold.co/40x40.png?text=C', message: 'Ah, the chain rule can be tricky. Let\'s break it down.', time: '10:33 AM' },
  ]);
  const [newMessage, setNewMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === '') return;

    const message: ChatMessage = {
      user: 'You',
      avatar: 'https://placehold.co/40x40.png',
      message: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages([...messages, message]);
    setNewMessage('');
  };
  
  const handleFileClick = () => {
    fileInputRef.current?.click();
  };


  return (
    <div className="flex h-full">
      <div className="flex flex-col w-full">
        <Card className="flex-1 flex flex-col h-full m-4">
            <CardHeader className="border-b">
                <CardTitle>Calculus Study Group</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 p-0">
                <ScrollArea className="h-[calc(100vh-20rem)] p-6">
                    <div className="space-y-6">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex items-start gap-4 ${msg.user === 'You' ? 'flex-row-reverse' : ''}`}>
                        <Avatar>
                            <AvatarImage src={msg.avatar} alt={msg.user} data-ai-hint="person avatar" />
                            <AvatarFallback>{msg.user.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className={`flex flex-col items-start ${msg.user === 'You' ? 'items-end' : ''}`}>
                            <div className={`max-w-md p-3 rounded-lg ${msg.user === 'You' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}>
                                <p className="text-sm font-semibold mb-1">{msg.user}</p>
                                <p className="text-sm whitespace-pre-wrap">{msg.message}</p>
                            </div>
                             <p className="text-xs text-muted-foreground mt-1">{msg.time}</p>
                        </div>
                        </div>
                    ))}
                    </div>
                </ScrollArea>
            </CardContent>
            <div className="p-4 border-t bg-background">
                <form onSubmit={handleSendMessage} className="relative flex gap-2">
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={handleFileClick}
                        className="text-muted-foreground"
                    >
                        <Paperclip className="h-5 w-5" />
                    </Button>
                     <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                    />
                    <Input
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type a message..."
                        className="flex-1"
                    />
                    <Button type="submit" size="icon">
                        <Send className="h-5 w-5" />
                    </Button>
                </form>
            </div>
        </Card>
      </div>
    </div>
  );
}
