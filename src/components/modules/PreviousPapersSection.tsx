import React from 'react';
import { motion } from 'motion/react';
import { 
  FileText, 
  Download, 
  Search, 
  Filter,
  ArrowRight,
  ExternalLink,
  Lock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const PAPERS = [
  { id: 1, title: "SSC CGL 2023 Tier 1", date: "Dec 3, 2023", category: "SSC", shift: "Morning", size: "2.4 MB" },
  { id: 2, title: "IBPS Clerk 2023 Prelims", date: "Oct 15, 2023", category: "Banking", shift: "Afternoon", size: "1.8 MB" },
  { id: 3, title: "RRB NTPC CBT-2 2022", date: "May 10, 2022", category: "Railway", shift: "All Shifts", size: "4.1 MB" },
  { id: 4, title: "UPSC CSAT Prelims 2023", date: "May 28, 2023", category: "UPSC", shift: "Morning", size: "3.2 MB" },
  { id: 5, title: "SBI PO 2023 Prelims", date: "Nov 5, 2023", category: "Banking", shift: "Morning", size: "2.1 MB" }
];

export function PreviousPapersSection() {
  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-3xl font-bold tracking-tight">Previous Year Papers</h1>
           <p className="text-muted-foreground">Download and practice with real exam papers from the last 3 years.</p>
        </div>
        <div className="flex gap-2">
           <Button variant="outline" className="rounded-xl"><Filter className="mr-2 h-4 w-4" /> Filter</Button>
           <Button className="bg-blue-600 rounded-xl">Unlock All</Button>
        </div>
      </div>

      <div className="relative">
         <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
         <Input placeholder="Search exam name (e.g. SSC, SBI PO)..." className="pl-11 h-12 rounded-2xl bg-white border-muted/30 focus-visible:ring-blue-500" />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-1 gap-4">
         {PAPERS.map((paper, i) => (
           <motion.div
             key={paper.id}
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: i * 0.05 }}
           >
              <Card className="rounded-2xl border-muted/30 hover:shadow-md transition-all group overflow-hidden">
                 <div className="flex flex-col sm:flex-row sm:items-center p-6 gap-6">
                    <div className="h-14 w-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors shadow-sm">
                       <FileText className="h-7 w-7" />
                    </div>
                    
                    <div className="flex-1 space-y-1">
                       <div className="flex items-center gap-2">
                          <h3 className="font-bold text-lg">{paper.title}</h3>
                          <Badge variant="secondary" className="text-[10px] uppercase font-bold">{paper.category}</Badge>
                       </div>
                       <p className="text-sm text-muted-foreground italic">
                          Date: {paper.date} • Shift: {paper.shift} • {paper.size}
                       </p>
                    </div>

                    <div className="flex items-center gap-3">
                       <Button variant="ghost" size="sm" className="rounded-xl hover:bg-blue-50 text-blue-600 font-bold group-hover:bg-blue-50">
                          <Download className="mr-2 h-4 w-4" /> PDF
                       </Button>
                       <Button size="sm" className="rounded-xl bg-blue-600 hover:bg-blue-700 shadow-md">
                          Solve Online <ArrowRight className="ml-2 h-4 w-4" />
                       </Button>
                    </div>
                 </div>
              </Card>
           </motion.div>
         ))}
      </div>

      {/* Premium Lock Section */}
      <Card className="rounded-[2.5rem] bg-indigo-900 text-white p-10 md:p-16 relative overflow-hidden text-center md:text-left">
         <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
               <h2 className="text-4xl font-extrabold leading-tight">Access 500+ Original Papers</h2>
               <p className="text-indigo-200 text-lg"> Get lifetime access to sorted previous year papers with detailed video solutions for just one-time fee.</p>
               <Button className="bg-white text-indigo-900 hover:bg-indigo-50 font-bold px-10 h-14 rounded-2xl text-lg shadow-xl shadow-indigo-500/20">
                  Upgrade to PRO
               </Button>
            </div>
            <div className="flex justify-center md:justify-end">
               <div className="relative h-64 w-64">
                  <div className="absolute inset-0 bg-white/10 rounded-full animate-pulse border border-white/20" />
                  <div className="absolute inset-10 bg-white/20 rounded-full flex items-center justify-center border border-white/30 backdrop-blur-sm">
                     <Lock className="h-20 w-20 text-white" />
                  </div>
               </div>
            </div>
         </div>
         {/* Decorative blobs */}
         <div className="absolute top-0 right-0 h-96 w-96 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
         <div className="absolute bottom-0 left-0 h-64 w-64 bg-indigo-500/20 rounded-full -ml-32 -mb-32 blur-3xl" />
      </Card>
    </div>
  );
}
