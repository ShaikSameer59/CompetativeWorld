import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Lightbulb, 
  FileText as FileIcon, 
  Zap, 
  CheckCircle2,
  ChevronRight,
  BookOpen,
  PlayCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TOPICS } from '@/constants/content';
import { CATEGORIES } from '@/constants/content';

export function ModuleView() {
  const { categoryId } = useParams();
  const category = CATEGORIES.find(c => c.id === categoryId);
  const topics = TOPICS[categoryId as keyof typeof TOPICS] || [];

  return (
    <div className="space-y-8 pb-20">
      <div className="flex items-center gap-4">
        <Link to="/">
          <Button variant="ghost" size="icon" className="rounded-full">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{category?.name} Preparation</h1>
          <p className="text-muted-foreground">Master {category?.name?.toLowerCase()} for top competitive exams.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {topics.map((topic, i) => (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="hover:shadow-md transition-all border-muted/30 overflow-hidden group">
                <div className="flex flex-col sm:flex-row">
                  <div className="sm:w-48 bg-muted/30 flex items-center justify-center p-8">
                    <BookOpen className="h-12 w-12 text-muted-foreground group-hover:text-blue-500 transition-colors" />
                  </div>
                  <div className="flex-1 p-6">
                    <div className="flex justify-between items-start mb-2">
                       <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">{topic.name}</CardTitle>
                       <span className={`text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded ${
                         topic.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                         topic.difficulty === 'Medium' ? 'bg-orange-100 text-orange-700' :
                         'bg-red-100 text-red-700'
                       }`}>
                         {topic.difficulty}
                       </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Covers fundamental concepts, shortcut tricks, and 50+ practice questions.
                    </p>
                    <div className="flex flex-wrap gap-2">
                       <Button size="sm" variant="outline" className="rounded-lg h-8 text-xs">
                          <Lightbulb className="mr-1 h-3 w-3" /> Formula
                       </Button>
                       <Button size="sm" variant="outline" className="rounded-lg h-8 text-xs">
                          <Zap className="mr-1 h-3 w-3" /> Shortcuts
                       </Button>
                       <Link to={`/${categoryId}/${topic.id}`}>
                         <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg h-8 text-xs px-4">
                            Learn More
                         </Button>
                       </Link>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="space-y-6">
          <Card className="rounded-3xl border-none shadow-lg shadow-blue-500/5 bg-blue-50 overflow-hidden">
            <CardHeader className="pb-2">
              <CardTitle className="text-blue-900">Your Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-blue-100">
                <span className="text-sm font-medium text-blue-800">Topics Completed</span>
                <span className="text-lg font-bold text-blue-900">3/15</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-blue-100">
                <span className="text-sm font-medium text-blue-800">Practice Score</span>
                <span className="text-lg font-bold text-blue-900">82%</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm font-medium text-blue-800">Tests Taken</span>
                <span className="text-lg font-bold text-blue-900">12</span>
              </div>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg shadow-blue-600/30">
                Quick Test
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
