import { Construction } from 'lucide-react';

export default function StudyRoomsPage() {
  return (
    <div className="flex flex-col gap-8 items-center justify-center text-center mt-16">
      <Construction className="h-24 w-24 text-muted-foreground/50" />
      <h1 className="text-3xl font-bold font-headline text-foreground">Study Rooms Coming Soon!</h1>
      <p className="text-muted-foreground max-w-md">
        We're building an amazing space for you to collaborate with your peers. Stay tuned for updates on virtual study rooms, peer Q&A, and shared resources.
      </p>
    </div>
  );
}
