import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, ClipboardCheck, Users, FileText, ArrowRight, Lightbulb } from "lucide-react";
import Link from "next/link";
import Logo from "@/components/logo";

export default function DashboardPage() {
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

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="flex items-center gap-4 mb-6">
          <Logo />
          <h1 className="text-5xl font-bold font-headline text-foreground">SynergyEd</h1>
        </div>
        <p className="text-2xl text-muted-foreground">Hello! How can I help you today?</p>
      </div>

      <div className="flex-none pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((feature) => (
            <Link href={feature.href} key={feature.title} legacyBehavior>
              <a className="block p-4 rounded-lg border bg-card text-card-foreground hover:bg-secondary/50 transition-colors hover:shadow-lg">
                <p className="font-semibold text-sm mb-1">{feature.title}</p>
                <p className="text-xs text-muted-foreground">{feature.description}</p>
              </a>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
