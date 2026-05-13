import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  BookOpen, 
  Zap, 
  HelpCircle, 
  CheckCircle2,
  ChevronRight,
  Calculator,
  Trophy
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export function TopicDetail() {
  const { categoryId, topicId } = useParams();
  
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <Link to={`/${categoryId}`}>
          <Button variant="ghost" size="sm" className="rounded-full">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to {categoryId}
          </Button>
        </Link>
        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground bg-muted px-3 py-1 rounded-full">
          Difficulty: Medium
        </span>
      </div>

      <div>
        <h1 className="text-4xl font-extrabold tracking-tight capitalize mb-2">{topicId?.replace('-', ' ')}</h1>
        <p className="text-xl text-muted-foreground">Master the foundational concepts and master shortcut tricks in minutes.</p>
      </div>

      <Tabs defaultValue="theory" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-muted/50 rounded-2xl p-1 mb-8 border border-muted/50 h-auto">
          <TabsTrigger value="theory" className="rounded-xl py-3 data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm transition-all text-xs sm:text-sm">
            <BookOpen className="mr-2 h-4 w-4 hidden sm:inline" /> Theory
          </TabsTrigger>
          <TabsTrigger value="formulas" className="rounded-xl py-3 data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm transition-all text-xs sm:text-sm">
            <Calculator className="mr-2 h-4 w-4 hidden sm:inline" /> Formulas
          </TabsTrigger>
          <TabsTrigger value="tricks" className="rounded-xl py-3 data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm transition-all text-xs sm:text-sm">
            <Zap className="mr-2 h-4 w-4 hidden sm:inline" /> Tricks
          </TabsTrigger>
          <TabsTrigger value="practice" className="rounded-xl py-3 data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm transition-all text-xs sm:text-sm">
            <HelpCircle className="mr-2 h-4 w-4 hidden sm:inline" /> Practice
          </TabsTrigger>
        </TabsList>

        <TabsContent value="theory" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Card className="rounded-3xl border-muted/30 shadow-sm p-8 space-y-6">
             <div className="prose prose-blue max-w-none dark:prose-invert">
                <h3 className="text-2xl font-bold flex items-center gap-2">
                   <BookOpen className="h-6 w-6 text-blue-500" />
                   What is {topicId?.replace('-', ' ')}?
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                   In mathematics, {topicId?.replace('-', ' ')} is a fundamental concept used in daily life, banking, and commercial transactions. 
                   Understanding this is crucial for solving 40% of standard aptitude questions.
                </p>
                <div className="bg-blue-50 rounded-2xl p-6 my-6 border border-blue-100">
                   <h4 className="font-bold text-blue-900 mb-2">Key Definition</h4>
                   <p className="text-blue-800 text-sm italic">
                      "A relationship between two quantities where one represents a part of the total expressed relative to 100."
                   </p>
                </div>
                <h4 className="text-xl font-bold mt-8">Solved Example 1</h4>
                <div className="bg-muted/30 p-6 rounded-2xl space-y-3 mt-4">
                   <p className="font-medium">Q: Find 20% of 500?</p>
                   <div className="pl-4 border-l-4 border-blue-500 py-1 text-sm space-y-2">
                      <p><span className="font-bold">Step 1:</span> Convert % to fraction (20/100 = 1/5)</p>
                      <p><span className="font-bold">Step 2:</span> Multiply by the number (1/5 * 500)</p>
                      <p><span className="font-bold">Answer:</span> 100</p>
                   </div>
                </div>
             </div>
          </Card>
        </TabsContent>

        <TabsContent value="formulas" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid sm:grid-cols-2 gap-4">
             {[
               { name: "Basic Formula", formula: "Value = (P/100) * Total" },
               { name: "Reverse Formula", formula: "Total = (Value/P) * 100" },
               { name: "Successive Change", formula: "Total % = [a + b + (ab/100)]%" },
               { name: "Salary Increase", formula: "New = Original * (1 + R/100)" }
             ].map((f, i) => (
               <Card key={i} className="rounded-2xl bg-gradient-to-br from-indigo-50 to-white border-muted/30 overflow-hidden relative group">
                  <CardHeader>
                     <CardTitle className="text-sm text-muted-foreground">{f.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                     <p className="text-2xl font-mono font-bold text-indigo-900 group-hover:scale-105 transition-transform origin-left">{f.formula}</p>
                  </CardContent>
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                     <Calculator className="h-12 w-12" />
                  </div>
               </Card>
             ))}
          </div>
        </TabsContent>

        <TabsContent value="tricks" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
           <Card className="rounded-3xl overflow-hidden border-none shadow-lg">
              <div className="bg-yellow-500 p-6 text-white flex items-center gap-4">
                 <Zap className="h-10 w-10 fill-current" />
                 <div>
                    <h3 className="text-xl font-bold">The Magic Multiplier</h3>
                    <p className="text-yellow-100 text-sm">Save 30 seconds on every calculation.</p>
                 </div>
              </div>
              <CardContent className="p-8 space-y-6">
                 <div className="space-y-4">
                    <p className="text-muted-foreground">Instead of dividing by 100 every time, memorize these common fractions:</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                       {[
                         { f: "1/2", p: "50%" },
                         { f: "1/3", p: "33.33%" },
                         { f: "1/4", p: "25%" },
                         { f: "1/5", p: "20%" },
                         { f: "1/6", p: "16.67%" },
                         { f: "1/8", p: "12.5%" },
                         { f: "1/9", p: "11.11%" },
                         { f: "1/10", p: "10%" },
                       ].map((item, i) => (
                         <div key={i} className="flex flex-col items-center p-3 rounded-xl bg-muted/50 border border-muted/30">
                            <span className="font-bold text-lg">{item.f}</span>
                            <span className="text-xs text-muted-foreground">{item.p}</span>
                         </div>
                       ))}
                    </div>
                 </div>
              </CardContent>
           </Card>
        </TabsContent>

        <TabsContent value="practice" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
           <div className="space-y-4">
              {[1, 2, 3].map((q) => (
                <Card key={q} className="rounded-2xl border-muted/30 hover:border-blue-300 transition-colors">
                  <CardHeader>
                    <div className="flex justify-between items-center mb-2">
                       <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">Question {q}</span>
                       <span className="text-xs text-muted-foreground flex items-center gap-1"><Trophy className="h-3 w-3" /> +10 Pts</span>
                    </div>
                    <CardTitle className="text-base font-medium">
                       A student has to secure 40% marks to pass an exam. If he gets 178 marks and fails by 22 marks, what was the maximum marks for the exam?
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {['400', '500', '600', '800'].map((opt) => (
                          <Button key={opt} variant="outline" className="justify-start h-12 rounded-xl border-muted/30 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700">
                             {opt}
                          </Button>
                        ))}
                     </div>
                  </CardContent>
                </Card>
              ))}
              <Button className="w-full py-8 text-lg font-bold rounded-2xl shadow-xl shadow-blue-500/20 bg-blue-600 hover:bg-blue-700">
                 Complete Quiz & Get Medal
              </Button>
           </div>
        </TabsContent>
      </Tabs>

      {/* FAQ Section */}
      <section className="mt-12 space-y-4">
        <h3 className="text-2xl font-bold">Frequently Asked Questions</h3>
        <Accordion type="single" collapsible className="w-full space-y-2">
          <AccordionItem value="item-1" className="border rounded-2xl px-4 bg-white">
            <AccordionTrigger className="hover:no-underline font-semibold py-4">Is this topic important for Banking exams?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground pb-4">
              Yes, this is one of the most high-weightage topics. Expect 2-3 direct questions and its application in Data Interpretation.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2" className="border rounded-2xl px-4 bg-white">
            <AccordionTrigger className="hover:no-underline font-semibold py-4">What's the best way to master this?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground pb-4">
              First, memorize the fractional values in the 'Tricks' tab. Then solve at least 50 questions ranging from easy to hard.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3" className="border rounded-2xl px-4 bg-white">
            <AccordionTrigger className="hover:no-underline font-semibold py-4">Are there any advanced tricks?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground pb-4">
              The 'Successive Change' formula is a powerful advanced trick for multi-step problems. Check the 'Formulas' tab for details.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
    </div>
  );
}
