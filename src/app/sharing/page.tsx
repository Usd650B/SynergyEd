
'use client'

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AtSign, Copy, Link as LinkIcon, Plus, Send, Users } from "lucide-react";
import { useState } from "react";

export default function SharingPage() {
    const [invitedCount, setInvitedCount] = useState(3);
    const discussionLink = "https://synergyed.app/chat/a1b2c3d4";

  return (
    <div className="flex justify-center items-center h-full p-4">
      <Card className="max-w-2xl w-full shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-4">
             <div className="p-3 bg-primary/10 rounded-full">
                <Users className="h-8 w-8 text-primary" />
            </div>
            <div>
                <CardTitle className="text-3xl font-bold font-headline">Invite Others to Chat</CardTitle>
                <CardDescription className="text-muted-foreground">Share this Q&amp;A session with your friends and classmates.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
            <div>
                <Label htmlFor="invite-link">Shareable Link</Label>
                <div className="flex gap-2 mt-2">
                    <Input id="invite-link" readOnly value={discussionLink} />
                    <Button variant="outline" size="icon" onClick={() => navigator.clipboard.writeText(discussionLink)}>
                        <Copy className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            <div className="relative">
              <Separator />
              <div className="absolute inset-0 flex items-center">
                <span className="bg-card px-2 text-muted-foreground text-sm">OR</span>
              </div>
            </div>

            <div>
                 <Label htmlFor="invite-email">Invite via Email</Label>
                <div className="flex gap-2 mt-2">
                    <div className="relative flex-grow">
                         <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input id="invite-email" placeholder="student@example.com" className="pl-10" />
                    </div>
                    <Button>
                        <Send className="mr-2 h-4 w-4" />
                        Send Invite
                    </Button>
                </div>
            </div>

            <Separator />

            <div>
                <h3 className="font-medium">Invited ({invitedCount}/5)</h3>
                <p className="text-sm text-muted-foreground">
                    You can invite {5 - invitedCount} more people. <Button variant="link" className="p-0 h-auto" asChild><a href="/pricing">Upgrade</a></Button> for more slots.
                </p>
                <div className="mt-4 space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                             <Avatar>
                                <AvatarImage src="https://placehold.co/40x40.png?text=A" alt="Alex" data-ai-hint="person avatar" />
                                <AvatarFallback>A</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">Alex</p>
                                <p className="text-sm text-muted-foreground">alex@example.com</p>
                            </div>
                        </div>
                        <Button variant="outline" size="sm">Remove</Button>
                    </div>
                     <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                             <Avatar>
                                <AvatarImage src="https://placehold.co/40x40.png?text=B" alt="Brenda" data-ai-hint="person avatar" />
                                <AvatarFallback>B</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">Brenda</p>
                                <p className="text-sm text-muted-foreground">brenda@example.com</p>
                            </div>
                        </div>
                        <Button variant="outline" size="sm">Remove</Button>
                    </div>
                     <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                             <Avatar>
                                <AvatarImage src="https://placehold.co/40x40.png?text=C" alt="Chris" data-ai-hint="person avatar" />
                                <AvatarFallback>C</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">Chris</p>
                                <p className="text-sm text-muted-foreground">chris@example.com</p>
                            </div>
                        </div>
                        <Button variant="outline" size="sm">Remove</Button>
                    </div>
                </div>
            </div>
            
        </CardContent>
        <CardFooter>
          <Button className="w-full" size="lg">Done</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
