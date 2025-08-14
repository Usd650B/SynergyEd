import { Construction } from 'lucide-react';

export default function AssignmentsPage() {
  return (
    <div className="flex flex-col gap-8 items-center justify-center text-center mt-16">
      <Construction className="h-24 w-24 text-muted-foreground/50" />
      <h1 className="text-3xl font-bold font-headline text-foreground">Assignment Helper is Coming Soon!</h1>
      <p className="text-muted-foreground max-w-md">
        Soon you'll be able to upload assignment prompts, break them into smaller tasks, and track your progress to stay motivated and organized.
      </p>
    </div>
  );
}
