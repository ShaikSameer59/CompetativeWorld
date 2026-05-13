import React from 'react';
import { motion } from 'motion/react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Chrome } from 'lucide-react';

export function AuthScreen() {
  const { login } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white rounded-[2rem] shadow-2xl shadow-blue-500/10 overflow-hidden"
      >
        <div className="bg-blue-600 p-12 text-center text-white relative">
          <div className="relative z-10">
             <div className="h-16 w-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-black/20">
                <span className="text-blue-600 font-extrabold text-4xl">C</span>
             </div>
             <h1 className="text-3xl font-bold mb-2">CompetitiveWorld</h1>
             <p className="text-blue-100 text-sm">Your ultimate companion for exam excellence.</p>
          </div>
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12 blur-2xl" />
        </div>
        
        <div className="p-8 space-y-6">
           <div className="space-y-2 text-center">
              <h2 className="text-2xl font-bold tracking-tight">Welcome Back</h2>
              <p className="text-muted-foreground text-sm">Sign in to sync your progress across devices.</p>
           </div>

           <Button 
             onClick={login}
             className="w-full h-14 bg-white border border-muted hover:bg-muted text-foreground font-bold rounded-2xl flex items-center justify-center gap-3 transition-all"
           >
             <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="h-6 w-6" />
             Continue with Google
           </Button>

           <div className="relative">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-muted" /></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-4 text-muted-foreground">Demo Preview</span></div>
           </div>

           <div className="grid grid-cols-3 gap-4 text-center">
              <div className="space-y-1">
                 <p className="text-xl">🏆</p>
                 <p className="text-[10px] font-bold text-muted-foreground uppercase">Ranking</p>
              </div>
              <div className="space-y-1">
                 <p className="text-xl">⚡</p>
                 <p className="text-[10px] font-bold text-muted-foreground uppercase">Quizzes</p>
              </div>
              <div className="space-y-1">
                 <p className="text-xl">📊</p>
                 <p className="text-[10px] font-bold text-muted-foreground uppercase">Analytics</p>
              </div>
           </div>

           <p className="text-[10px] text-center text-muted-foreground px-4 leading-relaxed">
              By continuing, you agree to CompetitiveWorld Terms of Service and Privacy Policy.
           </p>
        </div>
      </motion.div>
    </div>
  );
}
