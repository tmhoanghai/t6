import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Timer, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function ClassCountdown() {
  const { t } = useLanguage();
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number } | null>(null);
  const [isOngoing, setIsOngoing] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      // Calculate Vietnam time (UTC+7)
      const vietnamTime = new Date(now.toLocaleString("en-US", {timeZone: "Asia/Ho_Chi_Minh"}));
      
      const currentDay = vietnamTime.getDay(); // 0 is Sunday, 1 is Monday...
      const currentTime = vietnamTime.getHours() * 60 + vietnamTime.getMinutes();
      
      const classStart = 18 * 60 + 30; // 18:30
      const classEnd = 20 * 60; // 20:00
      
      const classDays = [1, 2, 3, 4, 5, 6];
      
      if (classDays.includes(currentDay) && currentTime >= classStart && currentTime < classEnd) {
        setIsOngoing(true);
        setTimeLeft(null);
        return;
      }
      
      setIsOngoing(false);
      
      let nextClassDate = new Date(vietnamTime);
      let found = false;
      let daysToAdd = 0;
      
      while (!found) {
        const checkDate = new Date(vietnamTime);
        checkDate.setDate(vietnamTime.getDate() + daysToAdd);
        const checkDay = checkDate.getDay();
        
        if (classDays.includes(checkDay)) {
          const startTime = new Date(checkDate);
          startTime.setHours(18, 30, 0, 0);
          
          if (startTime > vietnamTime) {
            const diff = startTime.getTime() - vietnamTime.getTime();
            const hours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor((diff / (1000 * 60)) % 60);
            const seconds = Math.floor((diff / 1000) % 60);
            
            setTimeLeft({ hours, minutes, seconds });
            found = true;
          }
        }
        daysToAdd++;
        if (daysToAdd > 7) break;
      }
    };

    const timer = setInterval(calculateTimeLeft, 1000);
    calculateTimeLeft();
    
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed bottom-24 right-8 z-40">
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl flex flex-col items-center min-w-[160px]"
        >
          <div className="flex items-center gap-2 mb-3">
            {isOngoing ? (
              <Clock className="w-4 h-4 text-green-500 animate-pulse" />
            ) : (
              <Timer className="w-4 h-4 text-blue-500" />
            )}
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
              {isOngoing ? t('countdown.ongoing') : t('countdown.nextClass')}
            </span>
          </div>

          {!isOngoing && timeLeft && (
            <div className="flex gap-2">
              <div className="flex flex-col items-center">
                <span className="text-xl font-bold font-mono text-white leading-none">
                  {timeLeft.hours.toString().padStart(2, '0')}
                </span>
                <span className="text-[8px] uppercase tracking-tighter text-gray-500 mt-1">{t('countdown.hours')}</span>
              </div>
              <span className="text-xl font-bold font-mono text-blue-600 leading-none">:</span>
              <div className="flex flex-col items-center">
                <span className="text-xl font-bold font-mono text-white leading-none">
                  {timeLeft.minutes.toString().padStart(2, '0')}
                </span>
                <span className="text-[8px] uppercase tracking-tighter text-gray-500 mt-1">{t('countdown.minutes')}</span>
              </div>
              <span className="text-xl font-bold font-mono text-blue-600 leading-none">:</span>
              <div className="flex flex-col items-center">
                <span className="text-xl font-bold font-mono text-white leading-none">
                  {timeLeft.seconds.toString().padStart(2, '0')}
                </span>
                <span className="text-[8px] uppercase tracking-tighter text-gray-500 mt-1">{t('countdown.seconds')}</span>
              </div>
            </div>
          )}

          {isOngoing && (
            <div className="text-sm font-bold text-green-500 uppercase tracking-widest animate-pulse">
              18:30 - 20:00
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
