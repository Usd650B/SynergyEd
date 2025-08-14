'use client';

import { useState } from 'react';
import { generateQuiz, type QuizQuestion } from '@/ai/flows/predictive-quizzes';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Loader2, Sparkles, ArrowRight, CheckCircle, XCircle, Trophy } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

type QuizState = 'config' | 'playing' | 'finished';
type AnswerState = {
  selectedOption: number | null;
  isCorrect: boolean | null;
};

export default function QuizPage() {
  const [quizState, setQuizState] = useState<QuizState>('config');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answerState, setAnswerState] = useState<AnswerState>({ selectedOption: null, isCorrect: null });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleStartQuiz(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const performanceHistory = formData.get('performanceHistory') as string;
    const courseName = formData.get('courseName') as string;
    
    if (!performanceHistory || !courseName) {
      setError('Please fill in all fields.');
      setIsLoading(false);
      return;
    }

    try {
      const result = await generateQuiz({
        studentId: 'test-student', // Placeholder
        courseName,
        performanceHistory,
        numberOfQuestions: 5,
      });

      if (result.quiz && result.quiz.length > 0) {
        setQuestions(result.quiz);
        setQuizState('playing');
        setCurrentQuestionIndex(0);
        setScore(0);
        setAnswerState({ selectedOption: null, isCorrect: null });
      } else {
        setError('Could not generate a quiz. Please try again with a different topic.');
      }
    } catch (e: any) {
      setError(e.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }
  
  const handleAnswerSubmit = () => {
    if (answerState.selectedOption === null) return;

    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = answerState.selectedOption === currentQuestion.correctAnswerIndex;
    
    setAnswerState(prev => ({ ...prev, isCorrect }));
    if (isCorrect) {
      setScore(s => s + 1);
    }
  };

  const handleNextQuestion = () => {
    setAnswerState({ selectedOption: null, isCorrect: null });
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(i => i + 1);
    } else {
      setQuizState('finished');
    }
  };

  const restartQuiz = () => {
    setQuizState('config');
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setScore(0);
    setError(null);
  };
  
  const renderConfig = () => (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline text-foreground">Predictive Quiz</h1>
        <p className="text-muted-foreground mt-1">Tell us your weak areas to get a tailored quiz.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Quiz Setup</CardTitle>
          <CardDescription>Describe topics you find difficult to generate a focused quiz.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleStartQuiz} className="flex flex-col gap-4">
            <div className="grid w-full gap-1.5">
              <Label htmlFor="courseName">Course Name</Label>
              <Input id="courseName" name="courseName" placeholder="e.g., Introduction to Calculus" required disabled={isLoading} />
            </div>
            <div className="grid w-full gap-1.5">
              <Label htmlFor="performanceHistory">Weak Areas</Label>
              <Textarea
                placeholder="e.g., I'm struggling with derivatives and integrals. I also find it hard to understand limits."
                id="performanceHistory"
                name="performanceHistory"
                rows={5}
                required
                disabled={isLoading}
              />
            </div>
            {error && (
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <Button type="submit" disabled={isLoading} className="w-full md:w-auto self-start">
              {isLoading ? (
                <> <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating Quiz... </>
              ) : (
                <> <Sparkles className="mr-2 h-4 w-4" /> Start Quiz </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );

  const renderPlaying = () => {
    const currentQuestion = questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    
    return (
      <div className="flex flex-col gap-6 max-w-2xl mx-auto">
        <div>
          <div className="flex justify-between items-center mb-2">
            <h1 className="text-2xl font-bold font-headline text-foreground">{currentQuestion.topic}</h1>
            <p className="text-sm text-muted-foreground font-medium">Question {currentQuestionIndex + 1} of {questions.length}</p>
          </div>
          <Progress value={progress} className="w-full" />
        </div>
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>{currentQuestion.question}</CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup
              onValueChange={(value) => setAnswerState(prev => ({...prev, selectedOption: parseInt(value)}))}
              disabled={answerState.isCorrect !== null}
              className="gap-3"
            >
              {currentQuestion.options.map((option, index) => {
                const isSelected = answerState.selectedOption === index;
                const isCorrectAnswer = currentQuestion.correctAnswerIndex === index;
                const showResult = answerState.isCorrect !== null;

                return (
                  <Label key={index} className={cn(
                    "flex items-center gap-4 p-4 border rounded-lg cursor-pointer transition-colors",
                    "hover:bg-secondary",
                    isSelected && "ring-2 ring-primary",
                    showResult && isCorrectAnswer && "bg-green-100 border-green-400 text-green-900 ring-2 ring-green-400 dark:bg-green-900/30 dark:border-green-700 dark:text-green-200 dark:ring-green-700",
                    showResult && isSelected && !isCorrectAnswer && "bg-red-100 border-red-400 text-red-900 ring-2 ring-red-400 dark:bg-red-900/30 dark:border-red-700 dark:text-red-200 dark:ring-red-700"
                  )}>
                    <RadioGroupItem value={String(index)} id={`option-${index}`} />
                    <span>{option}</span>
                    {showResult && isCorrectAnswer && <CheckCircle className="ml-auto h-5 w-5 text-green-600 dark:text-green-500" />}
                    {showResult && isSelected && !isCorrectAnswer && <XCircle className="ml-auto h-5 w-5 text-red-600 dark:text-red-500" />}
                  </Label>
                )
              })}
            </RadioGroup>
          </CardContent>
        </Card>
        
        {answerState.isCorrect !== null && (
          <Alert variant={answerState.isCorrect ? "default" : "destructive"} className={answerState.isCorrect ? "bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800" : ""}>
             <AlertTitle>{answerState.isCorrect ? 'Correct!' : 'Incorrect'}</AlertTitle>
             <AlertDescription>
              The correct answer is: <strong>{currentQuestion.options[currentQuestion.correctAnswerIndex]}</strong>.
             </AlertDescription>
          </Alert>
        )}
        
        <div className="flex justify-end">
          {answerState.isCorrect === null ? (
            <Button onClick={handleAnswerSubmit} disabled={answerState.selectedOption === null}>Check Answer</Button>
          ) : (
            <Button onClick={handleNextQuestion}>Next <ArrowRight className="ml-2 h-4 w-4"/></Button>
          )}
        </div>
      </div>
    );
  }
  
  const renderFinished = () => (
    <div className="flex flex-col gap-8 items-center text-center max-w-md mx-auto mt-16">
      <Trophy className="h-24 w-24 text-yellow-500"/>
      <h1 className="text-3xl font-bold font-headline text-foreground">Quiz Completed!</h1>
      <p className="text-muted-foreground">You've successfully completed the quiz. Great job!</p>
      <Card className="w-full bg-secondary/50">
        <CardContent className="p-6">
          <p className="text-lg text-muted-foreground">Your Score</p>
          <p className="text-5xl font-bold mt-2 text-primary">{score} / {questions.length}</p>
          <p className="text-muted-foreground mt-2 text-xl">{Math.round((score/questions.length)*100)}%</p>
        </CardContent>
      </Card>
      <Button onClick={restartQuiz} className="w-full">Take Another Quiz</Button>
    </div>
  );

  switch (quizState) {
    case 'config':
      return renderConfig();
    case 'playing':
      return questions.length > 0 ? renderPlaying() : null;
    case 'finished':
      return renderFinished();
    default:
      return null;
  }
}
