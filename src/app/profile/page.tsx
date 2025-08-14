
'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Camera } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function ProfilePage() {
  const [username, setUsername] = useState('Student');
  const [email] = useState('student@synergy.ed');
  const [avatarPreview, setAvatarPreview] = useState<string | null>('https://placehold.co/128x128.png');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { toast } = useToast();

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveChanges = () => {
    // In a real application, you would handle file upload and data saving here.
    toast({
      title: 'Profile Updated',
      description: 'Your changes have been saved successfully.',
    });
  };

  return (
    <div className="flex justify-center items-start h-full p-4 sm:p-8 overflow-y-auto">
      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold font-headline">My Profile</CardTitle>
          <CardDescription>Manage your profile settings and personal information.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="relative">
              <Avatar className="h-32 w-32">
                <AvatarImage src={avatarPreview || ''} alt="User Avatar" data-ai-hint="profile picture" />
                <AvatarFallback>{username.charAt(0)}</AvatarFallback>
              </Avatar>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                ref={fileInputRef}
                onChange={handleAvatarChange}
              />
              <Button
                size="icon"
                className="absolute bottom-1 right-1 rounded-full"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Change profile picture"
              >
                <Camera className="h-4 w-4" />
              </Button>
            </div>
            <div className="grid gap-1 text-center sm:text-left">
              <h2 className="text-2xl font-semibold">{username}</h2>
              <p className="text-sm text-muted-foreground">{email}</p>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="grid gap-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} readOnly disabled />
            </div>
          </div>
          
        </CardContent>
        <CardFooter className="border-t pt-6">
           <div className="flex justify-end w-full">
            <Button onClick={handleSaveChanges}>Save Changes</Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
