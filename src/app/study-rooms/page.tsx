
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
  const [messages, setMessages] = useState<ChatMessage[]>([]);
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
                    {messages.length === 0 ? (
                        <div className="text-center text-muted-foreground py-8">
                            No messages yet. Start the conversation!
                        </div>
                    ) : messages.map((msg, index) => (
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
