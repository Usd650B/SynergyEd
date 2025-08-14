import { Construction } from 'lucide-react';

export default function StudyPlanPage() {
  return (
    <div className="flex flex-col gap-8 items-center justify-center text-center mt-16">
      <Construction className="h-24 w-24 text-muted-foreground/50" />
      <h1 className="text-3xl font-bold font-headline text-foreground">This Page is Under Construction</h1>
      <p className="text-muted-foreground max-w-md">
        This feature is currently unavailable as we focus on the new Q&A experience.
      </p>
    </div>
  );
}
