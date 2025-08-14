import { Construction } from 'lucide-react';

export default function SharingPage() {
  return (
    <div className="flex flex-col gap-8 items-center justify-center text-center mt-16">
      <Construction className="h-24 w-24 text-muted-foreground/50" />
      <h1 className="text-3xl font-bold font-headline text-foreground">Sharing is Coming Soon!</h1>
      <p className="text-muted-foreground max-w-md">
        Get ready to share your questions and answers with friends and classmates. This feature is currently under construction.
      </p>
    </div>
  );
}
