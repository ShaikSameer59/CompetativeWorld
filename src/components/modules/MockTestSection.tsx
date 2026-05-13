import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clock, 
  CheckCircle2, 
  XCircle, 
  ChevronLeft, 
  ChevronRight, 
  Flag,
  AlertCircle,
  Trophy,
  History,
  Timer,
  BrainCircuit
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';

const SAMPLE_QUESTIONS = [
  {
    id: 1,
    question: "If A is mother of B, B is sister of C and C is father of D, how is A related to D?",
    options: ["Mother", "Grandmother", "Aunt", "Daughter"],
    correct: 1,
    explanation: "A is mother of B (female). B is sister of C (male). C is father of D. Therefore, A is the paternal grandmother of D."
  },
  {
    id: 2,
    question: "Select the related word: Horse : Jockey :: Car : ?",
    options: ["Mechanic", "Chauffeur", "Steering", "Brake"],
    correct: 1,
    explanation: "A jockey rides/controls a horse. Similarly, a chauffeur drives/controls a car."
  },
  {
    id: 3,
    question: "The ratio of the ages of A and B is 4:5 and the sum of their ages is 36 years. What will be the ratio of their ages after 4 years?",
    options: ["5:6", "9:11", "11:13", "4:5"],
    correct: 1,
    explanation: "Total sum = 4x + 5x = 9x = 36. x = 4. A = 16, B = 20. After 4 years: A = 20, B = 24. Ratio = 20:24 = 5:6."
  }
];

export function MockTestSection() {
  const [testStarted, setTestStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(600); // 10 mins
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (testStarted && timeLeft > 0 && !showResults) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setShowResults(true);
    }
    return () => clearInterval(timer);
  }, [testStarted, timeLeft, showResults]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentQuestion = SAMPLE_QUESTIONS[currentQuestionIndex];

  const handleNext = () => {
    if (currentQuestionIndex < SAMPLE_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setShowResults(true);
    }
  };

  const calculateScore = () => {
    let correctCount = 0;
    SAMPLE_QUESTIONS.forEach((q) => {
      if (answers[q.id] === q.correct) correctCount++;
    });
    return {
      correct: correctCount,
      incorrect: SAMPLE_QUESTIONS.length - correctCount,
      percent: Math.round((correctCount / SAMPLE_QUESTIONS.length) * 100)
    };
  };

  if (!testStarted) {
    return (
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex items-center gap-4 mb-4">
           <History className="h-8 w-8 text-blue-600" />
           <h1 className="text-3xl font-bold tracking-tight">Mock Test Hub</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
           <Card className="rounded-3xl border-none shadow-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-8 overflow-hidden relative group">
              <div className="relative z-10 space-y-6">
                 <div>
                    <h3 className="text-2xl font-bold">Standard Reasoning Drill #1</h3>
                    <p className="text-blue-100 text-sm">Balanced mix of logical and analytical puzzles.</p>
                 </div>
                 <div className="flex gap-4">
                    <div className="bg-white/10 px-3 py-1 rounded-lg backdrop-blur-md text-xs font-bold uppercase tracking-wider">
                       10 Mins
                    </div>
                    <div className="bg-white/10 px-3 py-1 rounded-lg backdrop-blur-md text-xs font-bold uppercase tracking-wider">
                       20 Qs
                    </div>
                 </div>
                 <Button 
                   onClick={() => setTestStarted(true)}
                   className="w-full bg-white text-blue-600 hover:bg-blue-50 font-bold rounded-2xl h-14"
                 >
                    Start Exam
                 </Button>
              </div>
              <BrainCircuit className="absolute -bottom-10 -right-10 h-40 w-40 text-white/10 group-hover:scale-110 transition-transform" />
           </Card>

           <Card className="rounded-3xl bg-muted/40 border-dashed border-2 flex flex-col items-center justify-center p-8 text-center gap-4">
              <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center">
                 <Trophy className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                 <h3 className="font-bold">More tests coming soon!</h3>
                 <p className="text-sm text-muted-foreground">We add new mock tests every week.</p>
              </div>
           </Card>
        </div>

        <section className="space-y-4">
           <h2 className="text-xl font-bold">Your Test History</h2>
           <div className="space-y-3">
              {[1, 2].map((i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white border rounded-2xl">
                   <div className="flex items-center gap-4">
                      <div className="h-10 w-10 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                         <CheckCircle2 className="h-6 w-6" />
                      </div>
                      <div>
                         <p className="font-bold text-sm">General Aptitude Test #{i}</p>
                         <p className="text-xs text-muted-foreground">Jan 12, 2024 • 85% Score</p>
                      </div>
                   </div>
                   <Button variant="ghost" size="sm" className="text-blue-600">Review</Button>
                </div>
              ))}
           </div>
        </section>
      </div>
    );
  }

  if (showResults) {
    const score = calculateScore();
    return (
      <div className="max-w-2xl mx-auto space-y-8 animate-in zoom-in-95 duration-500">
        <div className="text-center space-y-4">
           <div className="h-24 w-24 bg-yellow-400 rounded-full flex items-center justify-center mx-auto shadow-xl shadow-yellow-500/20 text-white">
              <Trophy className="h-12 w-12" />
           </div>
           <h1 className="text-3xl font-bold">Test Completed!</h1>
           <p className="text-muted-foreground">Here's how you performed in this session.</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
           <Card className="p-6 text-center rounded-3xl border-muted/30">
              <p className="text-3xl font-bold text-blue-600">{score.percent}%</p>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Accuracy</p>
           </Card>
           <Card className="p-6 text-center rounded-3xl border-muted/30">
              <p className="text-3xl font-bold text-indigo-600">{formatTime(600 - timeLeft)}</p>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Time Spent</p>
           </Card>
        </div>

        <Card className="rounded-3xl overflow-hidden border-muted/30">
           <CardHeader className="bg-muted/30 border-b">
              <CardTitle className="text-lg">Detailed Analytics</CardTitle>
           </CardHeader>
           <CardContent className="p-0">
              <ScrollArea className="h-[300px]">
                 <div className="p-6 space-y-6">
                    {SAMPLE_QUESTIONS.map((q, i) => (
                      <div key={q.id} className="space-y-2 border-b last:border-0 pb-6 mb-6">
                         <div className="flex gap-2">
                           <span className="font-bold text-blue-600">Q{i+1}:</span>
                           <p className="text-sm font-medium">{q.question}</p>
                         </div>
                         <div className="flex items-center gap-2 text-xs">
                            {answers[q.id] === q.correct ? (
                              <div className="flex items-center gap-1 text-green-600 font-bold">
                                 <CheckCircle2 className="h-3 w-3" /> Correct
                              </div>
                            ) : (
                              <div className="flex items-center gap-1 text-red-600 font-bold">
                                 <XCircle className="h-3 w-3" /> Incorrect
                              </div>
                            )}
                            <span className="text-muted-foreground">• Correct Ans: {q.options[q.correct]}</span>
                         </div>
                         <div className="mt-2 p-3 bg-muted rounded-xl text-xs italic text-muted-foreground uppercase">
                           <span className="font-bold uppercase not-italic mr-1">Explanation:</span>
                           {q.explanation}
                         </div>
                      </div>
                    ))}
                 </div>
              </ScrollArea>
           </CardContent>
        </Card>

        <div className="flex gap-4">
           <Button variant="outline" className="flex-1 rounded-2xl h-14" onClick={() => setTestStarted(false)}>Back Home</Button>
           <Button className="flex-1 bg-blue-600 hover:bg-blue-700 rounded-2xl h-14" onClick={() => {
              setAnswers({});
              setCurrentQuestionIndex(0);
              setTimeLeft(600);
              setShowResults(false);
           }}>Retry Test</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 fixed inset-0 z-[60] flex flex-col p-4 md:p-8 overflow-y-auto">
      <div className="max-w-5xl mx-auto w-full flex-1 flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-center justify-between bg-white dark:bg-card p-4 rounded-3xl shadow-sm border border-muted/30">
           <div className="flex items-center gap-3">
              <div className="h-8 w-8 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold">Q</div>
              <span className="font-bold hidden sm:inline">Exam Mode</span>
           </div>
           
           <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-xl border border-red-100">
                 <Timer className="h-4 w-4" />
                 <span className="font-mono font-bold text-lg">{formatTime(timeLeft)}</span>
              </div>
              <Button variant="ghost" size="sm" className="rounded-xl" onClick={() => setShowResults(true)}>Finish</Button>
           </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1">
           <div className="flex justify-between text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-1">
              <span>Question {currentQuestionIndex + 1} of {SAMPLE_QUESTIONS.length}</span>
              <span>{Math.round(((currentQuestionIndex + 1) / SAMPLE_QUESTIONS.length) * 100)}% Done</span>
           </div>
           <Progress value={((currentQuestionIndex + 1) / SAMPLE_QUESTIONS.length) * 100} className="h-1.5" />
        </div>

        {/* Question Area */}
        <div className="flex-1 grid lg:grid-cols-3 gap-6">
           <Card className="lg:col-span-2 rounded-[2rem] border-none shadow-xl p-8 md:p-12 flex flex-col justify-center space-y-8 min-h-[400px]">
              <motion.div
                key={currentQuestionIndex}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-8"
              >
                 <h2 className="text-2xl md:text-3xl font-bold leading-tight">
                    {currentQuestion.question}
                 </h2>
                 
                 <div className="grid grid-cols-1 gap-3">
                    {currentQuestion.options.map((opt, i) => (
                      <Button
                        key={i}
                        variant={answers[currentQuestion.id] === i ? "default" : "outline"}
                        onClick={() => setAnswers({...answers, [currentQuestion.id]: i})}
                        className={`h-16 justify-start text-left px-6 rounded-2xl text-lg transition-all border-muted/50 ${
                          answers[currentQuestion.id] === i ? 'bg-blue-600 ring-4 ring-blue-100 dark:ring-blue-900 border-none' : 'hover:bg-blue-50 hover:border-blue-300'
                        }`}
                      >
                         <span className="w-8 h-8 rounded-full bg-muted/50 flex items-center justify-center mr-4 text-sm font-bold border shrink-0">
                            {String.fromCharCode(65 + i)}
                         </span>
                         {opt}
                      </Button>
                    ))}
                 </div>
              </motion.div>
           </Card>

           <div className="space-y-6">
              <Card className="rounded-3xl border-none shadow-lg p-6 bg-white shrink-0">
                 <h3 className="font-bold mb-4 text-sm uppercase tracking-widest text-muted-foreground">Question Map</h3>
                 <div className="grid grid-cols-5 gap-2">
                    {SAMPLE_QUESTIONS.map((q, i) => (
                      <button
                        key={q.id}
                        onClick={() => setCurrentQuestionIndex(i)}
                        className={`h-10 rounded-xl font-bold text-xs flex items-center justify-center transition-all ${
                          currentQuestionIndex === i 
                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' 
                            : answers[q.id] !== undefined ? 'bg-green-100 text-green-700' : 'bg-muted/50'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                 </div>
              </Card>

              <div className="flex flex-col gap-3">
                 <Button 
                   className="h-16 rounded-2xl bg-blue-600 hover:bg-blue-700 text-lg font-bold shadow-xl shadow-blue-500/20"
                   onClick={handleNext}
                 >
                    {currentQuestionIndex === SAMPLE_QUESTIONS.length - 1 ? 'Finish & Review' : 'Save & Next'}
                    <ChevronRight className="ml-2 h-6 w-6" />
                 </Button>
                 <Button variant="ghost" className="h-14 rounded-2xl flex items-center gap-2 group">
                    <Flag className="h-4 w-4 group-hover:text-red-500" /> Mark for Review
                 </Button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
