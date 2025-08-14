
'use client';

import { useState } from 'react';
import { answerQuestion, AnswerQuestionOutput } from '@/ai/flows/q-and-a';
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, ClipboardCheck, Users, FileText, ArrowRight, Lightbulb, Search, Loader2 } from "lucide-react";
import Link from "next/link";
import Logo from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const FirebaseLogo = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L3 6.5V17.5L12 22L21 17.5V6.5L12 2Z" fill="#FFCA28"/>
    <path d="M12 2L3 6.5V17.5L12 22L21 17.5V6.5L12 2Z" stroke="#FFCA28" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="M12 11.5L21 6.5" stroke="#FFA000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 22V11.5L3 6.5" stroke="#FFC107" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 11.5L17 14.5L12 17.5L7 14.5L12 11.5Z" fill="#FFA000"/>
  </svg>
)

const GeminiLogo = () => (
 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.5 2C13.09 2 16 4.91 16 8.5C16 12.09 13.09 15 9.5 15C5.91 15 3 12.09 3 8.5C3 4.91 5.91 2 9.5 2Z" stroke="#4285F4" strokeWidth="1.5" strokeMiterlimit="10"/>
    <path d="M9.5 22C13.09 22 16 19.09 16 15.5C16 11.91 13.09 9 9.5 9C5.91 9 3 11.91 3 15.5C3 19.09 5.91 22 9.5 22Z" stroke="#34A853" strokeWidth="1.5" strokeMiterlimit="10"/>
    <path d="M19 10H21C21 10.93 20.63 11.78 20 12.4" stroke="#FBBC05" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21 4H19C19 4.93 19.37 5.78 20 6.4" stroke="#EA4335" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

type State = {
  result: AnswerQuestionOutput | null;
  error: string | null;
  pending: boolean;
};

export default function DashboardPage() {
  const [state, setState] = useState<State>({
    result: null,
    error: null,
    pending: false,
  });

  const features = [
    {
      title: "AI Study Plan",
      description: "Generate a personalized study plan from your syllabus.",
      href: "/study-plan",
      icon: <BookOpen className="h-5 w-5" />,
    },
    {
      title: "Predictive Quizzes",
      description: "Take a quiz tailored to your weak spots.",
      href: "/quiz",
      icon: <ClipboardCheck className="h-5 w-5" />,
    },
    {
      title: "Study Rooms",
      description: "Collaborate with classmates in virtual study rooms.",
      href: "/study-rooms",
      icon: <Users className="h-5 w-5" />,
    },
    {
      title: "Assignment Helper",
      description: "Break down complex assignments into manageable tasks.",
      href: "/assignments",
      icon: <FileText className="h-5 w-5" />,
    },
  ];

  const partners = [
    { name: "Firebase", logo: <FirebaseLogo /> },
    { name: "Gemini", logo: <GeminiLogo /> },
  ]

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ result: null, error: null, pending: true });

    const formData = new FormData(event.currentTarget);
    const query = formData.get('query') as string;

    if (!query) {
      setState({ result: null, error: 'Question cannot be empty.', pending: false });
      return;
    }

    try {
      const result = await answerQuestion({ query });
      setState({ result, error: null, pending: false });
    } catch (e: any) {
      setState({ result: null, error: e.message || 'An unexpected error occurred.', pending: false });
    }
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="flex items-center gap-4 mb-6">
          <Logo />
          <h1 className="text-5xl font-bold font-headline text-foreground">SynergyEd</h1>
        </div>
        <p className="text-2xl text-muted-foreground mb-6">Hello! How can I help you today?</p>
        
        <div className="w-full max-w-2xl">
          <form onSubmit={handleSubmit} className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              name="query"
              placeholder="Ask me anything..."
              className="w-full pl-10 pr-20 h-12 rounded-full text-lg"
              disabled={state.pending}
            />
            <Button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-9 rounded-full px-6"
              disabled={state.pending}
            >
              {state.pending ? <Loader2 className="animate-spin" /> : 'Ask'}
            </Button>
          </form>

          {state.error && (
            <Alert variant="destructive" className="mt-4 text-left">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}

          {state.result && (
            <Card className="mt-6 text-left">
              <CardContent className="p-6">
                <pre className="whitespace-pre-wrap font-body text-sm">
                  {state.result.answer}
                </pre>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      <div className="flex-none pb-8 mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((feature) => (
            <Link href={feature.href} key={feature.title} className="block p-4 rounded-lg border bg-card text-card-foreground hover:bg-secondary/50 transition-colors hover:shadow-lg">
              <div className="flex items-center gap-3">
                {feature.icon}
                <p className="font-semibold text-sm">{feature.title}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground mb-4">Powered by trusted technologies</p>
            <div className="flex justify-center items-center gap-8">
                {partners.map(partner => (
                    <div key={partner.name} className="flex items-center gap-2 text-muted-foreground">
                        {partner.logo}
                        <span className="font-medium text-sm">{partner.name}</span>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  )
}
