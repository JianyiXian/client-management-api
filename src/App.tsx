import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Server, Users, CheckCircle, AlertCircle } from 'lucide-react';

export default function App() {
  const [status, setStatus] = useState<'loading' | 'connected' | 'error'>('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/test')
      .then((res) => res.json())
      .then((data) => {
        setMessage(data.message);
        setStatus('connected');
      })
      .catch((err) => {
        console.error(err);
        setStatus('error');
      });
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center justify-center p-6 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-2xl"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-emerald-500/10 rounded-xl">
            <Users className="w-6 h-6 text-emerald-500" />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">CMS Backend</h1>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl border border-zinc-700/50">
            <div className="flex items-center gap-3">
              <Server className="w-5 h-5 text-zinc-400" />
              <span className="text-sm font-medium">Server Status</span>
            </div>
            {status === 'loading' && (
              <div className="w-4 h-4 border-2 border-zinc-500 border-t-transparent rounded-full animate-spin" />
            )}
            {status === 'connected' && (
              <div className="flex items-center gap-2 text-emerald-500 text-sm font-medium">
                <CheckCircle className="w-4 h-4" />
                Connected
              </div>
            )}
            {status === 'error' && (
              <div className="flex items-center gap-2 text-rose-500 text-sm font-medium">
                <AlertCircle className="w-4 h-4" />
                Error
              </div>
            )}
          </div>

          {status === 'connected' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-xl"
            >
              <p className="text-xs uppercase tracking-widest text-emerald-500/60 font-bold mb-1">Response from API</p>
              <p className="text-lg font-mono text-emerald-400">"{message}"</p>
            </motion.div>
          )}

          <div className="pt-4 border-t border-zinc-800">
            <p className="text-xs text-zinc-500 leading-relaxed">
              This Client Management System is running on Express with MongoDB Atlas integration. 
              MVC architecture implemented with Models, Controllers, and Routes.
            </p>
          </div>
        </div>
      </motion.div>
      
      <p className="mt-8 text-zinc-600 text-xs font-mono uppercase tracking-widest">
        Port 3000 • Node.js • Express • Mongoose
      </p>
    </div>
  );
}
