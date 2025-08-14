import { Check, Users, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// Simulate payment logos
const AirtelMoneyLogo = () => <div className="w-16 h-8 bg-red-600 rounded flex items-center justify-center text-white font-bold">Airtel</div>;
const MpesaLogo = () => <div className="w-16 h-8 bg-green-500 rounded flex items-center justify-center text-white font-bold">M-Pesa</div>;
const TigoPesaLogo = () => <div className="w-16 h-8 bg-blue-800 rounded flex items-center justify-center text-white font-bold">Tigo</div>;


export default function PricingPage() {
  return (
    <div className="flex justify-center items-center h-full p-4">
      <Tabs defaultValue="discussion" className="w-full max-w-md">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="subscription">Subscription</TabsTrigger>
          <TabsTrigger value="discussion">Per Discussion</TabsTrigger>
        </TabsList>
        <TabsContent value="subscription">
          <Card className="w-full text-center shadow-lg">
            <CardHeader>
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-primary/10 rounded-full">
                    <Star className="h-8 w-8 text-primary" />
                </div>
              </div>
              <CardTitle className="text-3xl font-bold font-headline">Pro Subscription</CardTitle>
              <CardDescription className="text-muted-foreground">Unlock all features and get unlimited access to our Q&A platform.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="text-5xl font-bold">
                    ₦10,000
                    <span className="text-xl font-normal text-muted-foreground">/month</span>
                </div>
                <ul className="space-y-3 text-left">
                    <li className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-primary" />
                        <span>Unlimited questions and answers</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-primary" />
                        <span>Upload PDF documents</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-primary" />
                        <span>Create and manage your student profile</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-primary" />
                        <span>Share Q&A with other students</span>
                    </li>
                     <li className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-primary" />
                        <span>Priority support</span>
                    </li>
                </ul>
            </CardContent>
            <CardFooter className="flex-col gap-4">
              <Button className="w-full" size="lg">Subscribe Now</Button>
               <div className="flex justify-center items-center gap-4">
                    <AirtelMoneyLogo />
                    <MpesaLogo />
                    <TigoPesaLogo />
                </div>
                <p className="text-xs text-muted-foreground">Payments are processed securely.</p>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="discussion">
           <Card className="w-full text-center shadow-lg">
            <CardHeader>
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-primary/10 rounded-full">
                    <Users className="h-8 w-8 text-primary" />
                </div>
              </div>
              <CardTitle className="text-3xl font-bold font-headline">Premium Discussion</CardTitle>
              <CardDescription className="text-muted-foreground">Invite more people to your Q&A chat for a one-time fee.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="text-5xl font-bold">
                    5,000 TZS
                    <span className="text-xl font-normal text-muted-foreground">/discussion</span>
                </div>
                <ul className="space-y-3 text-left">
                    <li className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-primary" />
                        <span>Invite up to 10 people to a chat</span>
                    </li>
                     <li className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-primary" />
                        <span>Collaborate and learn together in real-time</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-primary" />
                        <span>One-time payment for this discussion</span>
                    </li>
                </ul>
            </CardContent>
            <CardFooter className="flex-col gap-4">
              <Button className="w-full" size="lg">Pay on the Spot</Button>
               <div className="flex justify-center items-center gap-4">
                    <AirtelMoneyLogo />
                    <MpesaLogo />
                    <TigoPesaLogo />
                </div>
                <p className="text-xs text-muted-foreground">Payments are processed securely.</p>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
