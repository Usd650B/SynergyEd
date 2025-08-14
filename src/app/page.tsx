
'use client';

import { useState, useRef, useEffect, use } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { answerQuestion } from '@/ai/flows/q-and-a';
import { Card, CardContent } from "@/components/ui/card";
import { ArrowUp, Paperclip, Loader2, User, Bot, Sparkles, Share2, Copy, Check } from "lucide-react";
import Logo from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { useChatHistory } from '@/context/ChatHistoryContext';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

type State = {
  messages: Message[];
  error: string | null;
  pending: boolean;
};

const initialState: State = {
    messages: [],
    error: null,
    pending: false,
};

export default function DashboardPage() {
  const [state, setState] = useState<State>(initialState);
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [copiedMessageIndex, setCopiedMessageIndex] = useState<number | null>(null);
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const router = useRouter();

  const { history, addHistory, updateHistory, getHistory } = useChatHistory();
  const chatId = searchParams.get('chatId');

  useEffect(() => {
    const newChat = searchParams.get('new');
    if (newChat) {
      setState(initialState);
      // remove chatId from url
      router.replace('/');
    } else if (chatId) {
      const chat = getHistory(chatId);
      if (chat) {
        setState({ ...initialState, messages: chat.messages });
      }
    } else {
        setState(initialState);
    }
  }, [searchParams, getHistory, router]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setFile(event.target.files[0]);
    }
  };

  const handleIconClick = () => {
    fileInputRef.current?.click();
  };

  const handleCopy = (content: string, index: number) => {
    navigator.clipboard.writeText(content).then(() => {
      setCopiedMessageIndex(index);
      setTimeout(() => setCopiedMessageIndex(null), 2000); // Reset after 2 seconds
    });
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const query = formData.get('query') as string;

    if (!query.trim()) {
      setState(prev => ({ ...prev, error: 'Question cannot be empty.'}));
      return;
    }

    setState(prev => ({ ...prev, error: null, pending: true }));

    let userMessageContent = query;
    if(file){
        userMessageContent = `Based on the file ${file.name}, ${query}`;
    }
    const userMessage: Message = { role: 'user', content: userMessageContent };
    
    const newMessages = [...state.messages, userMessage];
    setState(prev => ({ ...prev, messages: newMessages }));

    let fileContent: string | undefined;
    if (file) {
      try {
        fileContent = await file.text();
      } catch (e) {
        setState(prev => ({ ...prev, error: 'Could not read the file.', pending: false }));
        return;
      }
    }

    try {
      const result = await answerQuestion({ query, fileContent });
      const assistantMessage: Message = { role: 'assistant', content: result.answer };
      const updatedMessages = [...newMessages, assistantMessage];
      
      setState(prev => ({ ...prev, messages: updatedMessages, pending: false }));

      if (chatId) {
        updateHistory(chatId, updatedMessages);
      } else {
        const newChatId = addHistory(query, updatedMessages);
        router.push(`/?chatId=${newChatId}`);
      }

    } catch (e: any) {
      setState(prev => ({ ...prev, error: e.message || 'An unexpected error occurred.', pending: false }));
    } finally {
        setFile(null);
        if(fileInputRef.current) {
            fileInputRef.current.value = '';
        }
        form.reset();
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4">
        {state.messages.length === 0 && !state.pending ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="flex-grow flex flex-col justify-center items-center">
              <div className="flex items-center gap-4 mb-6">
                <Logo />
                <h1 className="text-5xl font-bold font-headline text-foreground">SynergyEd</h1>
              </div>
              <p className="text-2xl text-muted-foreground">Hello! How can I help you today?</p>
              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl">
                <Card>
                  <CardContent className="p-4">
                    <h3 className="text-lg font-semibold mb-2">Q&A</h3>
                    <p className="text-sm text-muted-foreground">Ask any question and get answers.</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <h3 className="text-lg font-semibold mb-2">Explain</h3>
                    <p className="text-sm text-muted-foreground">Get deep or normal explanations.</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <h3 className="text-lg font-semibold mb-2">PDF Upload</h3>
                    <p className="text-sm text-muted-foreground">Get answers from your documents.</p>
                  </CardContent>
                </Card>
              </div>
            </div>
            <div className="mt-16 text-center">
              <h2 className="text-lg font-semibold text-foreground mb-4">Powered by trusted companies</h2>
              <div className="flex justify-center items-center gap-8 grayscale opacity-70">
                <p className="text-2xl font-bold">Firebase</p>
                <p className="text-2xl font-bold">Gemini</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
             {state.messages.length > 0 && (
                 <div className="text-right">
                    <Button variant="outline" asChild>
                        <Link href="/sharing">
                            <Share2 className="mr-2 h-4 w-4" />
                            Share Discussion
                        </Link>
                    </Button>
                 </div>
             )}
            {state.messages.map((message, index) => (
              <div key={index} className={`flex items-start gap-4 ${message.role === 'user' ? 'justify-end' : ''}`}>
                 {message.role === 'assistant' && (
                   <div className="flex items-start gap-4 w-full">
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0">
                        <Bot size={20} />
                    </div>
                    <div className="group relative max-w-lg p-4 rounded-lg bg-secondary">
                        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                         <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => handleCopy(message.content, index)}>
                            {copiedMessageIndex === index ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                        </Button>
                    </div>
                   </div>
                 )}
                 {message.role === 'user' && (
                   <>
                    <div className={`max-w-lg p-4 rounded-lg ${message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}>
                      <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    </div>
                   <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center">
                    <User size={20} />
                  </div>
                  </>
                 )}
              </div>
            ))}
             {state.pending && (
                <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                        <Sparkles size={20} className="animate-pulse" />
                    </div>
                    <div className="max-w-lg p-4 rounded-lg bg-secondary">
                        <Loader2 className="animate-spin" />
                    </div>
                </div>
             )}
          </div>
        )}
      </div>

      <div className="p-4 border-t bg-background">
        <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="relative">
                <Textarea
                    name="query"
                    placeholder={file ? `Ask a question about ${file.name}` : "Ask me anything..."}
                    className="w-full pl-12 pr-12 py-3 resize-none"
                    disabled={state.pending}
                    rows={1}
                />
                <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                        accept=".txt"
                    />
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={handleIconClick}
                        disabled={state.pending}
                        className="text-muted-foreground"
                    >
                        <Paperclip className="h-5 w-5" />
                    </Button>
                </div>
                <Button
                    type="submit"
                    variant="ghost"
                    size="icon"
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                    disabled={state.pending}
                >
                    <ArrowUp className="h-5 w-5" />
                </Button>
            </form>
            {file && <p className="text-xs text-muted-foreground mt-2">Attached: {file.name}</p>}

            {state.error && (
                <Alert variant="destructive" className="mt-4 text-left">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.error}</AlertDescription>
                </Alert>
            )}
        </div>
      </div>
    </div>
  )
}
