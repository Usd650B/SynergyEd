import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, ClipboardCheck, Users, FileText, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl lg:text-4xl font-bold font-headline text-foreground">Welcome Back, Student!</h1>
        <p className="text-muted-foreground mt-1">Here's your personalized learning dashboard for today.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="hover:shadow-lg transition-shadow duration-300 border-border/50">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="font-headline">AI Study Plan</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Upload your syllabus and let our AI create a personalized study plan to guide your learning journey.</p>
            <Button asChild className="mt-4">
              <Link href="/study-plan">Get Started <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow duration-300 border-border/50">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <ClipboardCheck className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="font-headline">Predictive Quizzes</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Take customized quizzes based on your performance to reinforce your knowledge and tackle weak spots.</p>
            <Button asChild className="mt-4">
              <Link href="/quiz">Take a Quiz <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow duration-300 border-border/50">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="font-headline">Study Rooms</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Collaborate with classmates in virtual study rooms. Share notes, ask questions, and learn together.</p>
            <Button asChild className="mt-4" variant="secondary">
              <Link href="/study-rooms">Join a Room <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow duration-300 border-border/50">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="font-headline">Assignment Helper</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Break down complex assignments into manageable tasks and track your progress to stay on top of deadlines.</p>
            <Button asChild className="mt-4" variant="secondary">
              <Link href="/assignments">Get Help <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
