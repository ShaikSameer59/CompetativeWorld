import React from 'react';
import { motion } from 'motion/react';
import { 
  Calculator, 
  BrainCircuit, 
  Languages, 
  Globe, 
  ClipboardCheck, 
  FileText, 
  TrendingUp, 
  Trophy, 
  Clock,
  ArrowRight
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Link, useNavigate } from 'react-router-dom';
import { CATEGORIES, MOTIVATIONAL_QUOTES } from '@/constants/content';
import { useAuth } from '@/hooks/useAuth';

const iconMap: Record<string, any> = {
  Calculator,
  BrainCircuit,
  Languages,
  Globe,
  ClipboardCheck,
  FileText
};

export function Dashboard() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const quote = MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];

  return (
    <div className="space-y-8 pb-10">
      {/* Hero / Motivation */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-blue-600 p-8 text-white shadow-xl"
      >
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-3xl font-bold md:text-4xl mb-4">
            Hello, {profile?.displayName?.split(' ')[0] || 'Student'}! 👋
          </h1>
          <p className="text-blue-100 text-lg mb-6 italic">
            "{quote}"
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 flex items-center gap-3">
              <TrendingUp className="h-6 w-6 text-blue-200" />
              <div>
                <p className="text-xs text-blue-100 uppercase tracking-wider">Total Points</p>
                <p className="text-xl font-bold leading-none">{profile?.totalPoints || 0}</p>
              </div>
            </div>
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 flex items-center gap-3">
              <Trophy className="h-6 w-6 text-blue-200" />
              <div>
                <p className="text-xs text-blue-100 uppercase tracking-wider">Streak</p>
                <p className="text-xl font-bold leading-none">{profile?.streakCount || 0} Days</p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 bg-white/10 skew-x-[-20deg] translate-x-1/2" />
      </motion.div>

      {/* Categories */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold tracking-tight">Categories</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat, index) => {
            const Icon = iconMap[cat.icon];
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => navigate(`/${cat.id}`)}
              >
                <Card className="hover:shadow-lg transition-all cursor-pointer border-none bg-muted/40 group overflow-hidden h-full active:scale-95">
                  <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                    <div className={`${cat.color} p-4 rounded-2xl text-white group-hover:scale-110 transition-transform shadow-md shadow-inner`}>
                      <Icon className="h-8 w-8" />
                    </div>
                    <h3 className="font-semibold text-sm">{cat.name}</h3>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Progress Tracking */}
        <Card className="md:col-span-2 rounded-3xl border-muted/20 shadow-sm overflow-hidden">
          <CardHeader className="bg-muted/30 border-b">
            <CardTitle className="text-lg">Recent Progress</CardTitle>
            <CardDescription aria-hidden="true">You're doing great! Keep it up.</CardDescription>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="space-y-2 cursor-pointer group" onClick={() => navigate('/aptitude/percentages')}>
              <div className="flex justify-between text-sm py-1">
                <span className="font-medium group-hover:text-blue-600 transition-colors">Aptitude: Percentages</span>
                <span className="text-muted-foreground">80%</span>
              </div>
              <Progress value={80} className="h-2" />
            </div>
            <div className="space-y-2 cursor-pointer group" onClick={() => navigate('/reasoning/blood-relations')}>
              <div className="flex justify-between text-sm py-1">
                <span className="font-medium group-hover:text-blue-600 transition-colors">Reasoning: Blood Relations</span>
                <span className="text-muted-foreground">45%</span>
              </div>
              <Progress value={45} className="h-2" />
            </div>
            <div className="space-y-2 cursor-pointer group" onClick={() => navigate('/gk/indian-history')}>
              <div className="flex justify-between text-sm py-1">
                <span className="font-medium group-hover:text-blue-600 transition-colors">GK: Indian History</span>
                <span className="text-muted-foreground">20%</span>
              </div>
              <Progress value={20} className="h-2" />
            </div>
            
            <Button className="w-full bg-blue-50 text-blue-600 hover:bg-blue-100 border-none shadow-none mt-4">
              View Detailed Analytics
            </Button>
          </CardContent>
        </Card>

        {/* Recently Viewed / Daily Quiz */}
        <Card className="rounded-3xl border-muted/20 shadow-sm bg-gradient-to-br from-indigo-50 to-white dark:from-indigo-950/20 dark:to-background overflow-hidden relative">
          <CardHeader>
            <div className="h-10 w-10 bg-indigo-500 rounded-xl flex items-center justify-center text-white mb-2 shadow-lg shadow-indigo-500/20">
              <Clock className="h-6 w-6" />
            </div>
            <CardTitle>Daily Quiz</CardTitle>
            <CardDescription aria-hidden="true">Test your basics today!</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Take a 5-minute quick test on "Averages" to boost your streak.
            </p>
            <Button onClick={() => navigate('/mock-tests')} className="w-full group rounded-2xl py-6">
              Start Now
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </CardContent>
          <div className="absolute -bottom-8 -right-8 h-24 w-24 bg-indigo-500/10 rounded-full blur-2xl" />
        </Card>
      </div>

      {/* Top Mock Tests */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold tracking-tight">Top Mock Tests</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "SSC CGL Full-Length Mock", duration: "120 mins", questions: 100, attempts: "12.5k" },
            { title: "IBPS PO Prelims #1", duration: "60 mins", questions: 100, attempts: "8.2k" },
            { title: "UPSC CSAT Practice SET", duration: "120 mins", questions: 80, attempts: "5.1k" },
          ].map((test, i) => (
            <Card key={i} onClick={() => navigate('/mock-tests')} className="rounded-2xl border-muted/30 hover:border-blue-300 transition-colors group cursor-pointer overflow-hidden">
               <div className="h-2 bg-muted group-hover:bg-blue-500 transition-colors w-full" />
              <CardHeader className="pb-2">
                <CardTitle className="text-base">{test.title}</CardTitle>
                <div className="flex gap-3 text-xs text-muted-foreground pt-2">
                  <span className="flex items-center gap-1"><Clock className="h-3.3 w-3.5" /> {test.duration}</span>
                  <span className="flex items-center gap-1"><FileText className="h-3.3 w-3.5" /> {test.questions} Qs</span>
                </div>
              </CardHeader>
              <CardContent className="pb-4">
                <div className="flex items-center justify-between mt-2">
                   <p className="text-xs font-medium text-muted-foreground">{test.attempts} attempts</p>
                   <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 p-0 hover:bg-transparent">
                      Enroll <ArrowRight className="ml-1 h-3 w-3" />
                   </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
