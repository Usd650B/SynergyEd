
'use client'

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { AtSign, Copy, Users } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";


export default function SharingPage() {
    const [invitedCount, setInvitedCount] = useState(0);
    const [email, setEmail] = useState('');
    const discussionLink = "https://synergyed.app/chat/a1b2c3d4";
    const { toast } = useToast();

    const handleCopyLink = () => {
        navigator.clipboard.writeText(discussionLink);
        toast({
            description: "Link copied to clipboard!",
        });
    }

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
                    <Button variant="outline" size="icon" onClick={handleCopyLink}>
                        <Copy className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            <div className="relative flex justify-center">
              <Separator className="absolute inset-y-1/2"/>
              <span className="bg-card px-2 text-muted-foreground text-sm z-10">OR</span>
            </div>

            <div>
                 <Label htmlFor="invite-email">Invite via Email</Label>
                <div className="flex gap-2 mt-2">
                    <div className="relative flex-grow">
                         <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input id="invite-email" placeholder="student@example.com" className="pl-10" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <Button disabled={!email}>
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
                    {invitedCount === 0 && (
                        <div className="text-center text-muted-foreground py-4 border-2 border-dashed rounded-lg">
                            You haven't invited anyone yet.
                        </div>
                    ) 
                    // Render real data here
                    }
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
