'use client';

import { useState } from 'react';
import { generateStudyPlan, type StudyPlanOutput } from '@/ai/flows/ai-study-plan';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { BookOpen, Loader2, Sparkles } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type State = {
  result: StudyPlanOutput | null;
  error: string | null;
  pending: boolean;
};

export default function StudyPlanPage() {
  const [state, setState] = useState<State>({
    result: null,
    error: null,
    pending: false,
  });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ result: null, error: null, pending: true });

    const formData = new FormData(event.currentTarget);
    const syllabus = formData.get('syllabus') as string;

    if (!syllabus) {
      setState({ result: null, error: 'Syllabus cannot be empty.', pending: false });
      return;
    }

    try {
      const result = await generateStudyPlan({ syllabus });
      setState({ result, error: null, pending: false });
    } catch (e: any) {
      setState({ result: null, error: e.message || 'An unexpected error occurred.', pending: false });
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline text-foreground">AI Study Plan Generator</h1>
        <p className="text-muted-foreground mt-1">Paste your course syllabus below to get a personalized study plan.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Syllabus Input</CardTitle>
          <CardDescription>Provide your complete course syllabus for the best results. The more detail, the better the plan.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid w-full gap-1.5">
              <Label htmlFor="syllabus">Syllabus</Label>
              <Textarea
                placeholder="Paste your syllabus here..."
                id="syllabus"
                name="syllabus"
                rows={15}
                required
                disabled={state.pending}
              />
            </div>
            {state.error && (
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.error}</AlertDescription>
              </Alert>
            )}
            <Button type="submit" disabled={state.pending} className="w-full md:w-auto self-start">
              {state.pending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Plan
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {state.result && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              Your Personalized Study Plan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="whitespace-pre-wrap font-body text-sm bg-secondary/50 p-4 rounded-md">
              {state.result.studyPlan}
            </pre>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
