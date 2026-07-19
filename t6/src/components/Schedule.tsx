import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { scheduleData } from '../data/taekwondoData';
import { Clock, Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Schedule() {
  const { t } = useLanguage();
  const [selectedGroup, setSelectedGroup] = useState<'246' | '357' | 'all'>('all');
  const [currentDate, setCurrentDate] = useState(new Date());

  const groups = [
    { id: '246', label: 'Thứ 2 - 4 - 6', color: 'blue' },
    { id: '357', label: 'Thứ 3 - 5 - 7', color: 'yellow' },
    { id: 'all', label: 'Tất cả', color: 'white' }
  ];

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const isTrainingDay = (date: Date) => {
    const day = date.getDay(); // 0 is Sun, 1 is Mon...
    if (day === 0) return false; // Sunday never has class in this context

    if (selectedGroup === 'all') {
      return true; // Show all potential class days (Mon-Sat)
    }
    if (selectedGroup === '246') {
      return day === 1 || day === 3 || day === 5; // Mon, Wed, Fri
    }
    if (selectedGroup === '357') {
      return day === 2 || day === 4 || day === 6; // Tue, Thu, Sat
    }
    return false;
  };

  const nextMonth = () => {
    setCurrentDate(prev => {
      const next = new Date(prev.getFullYear(), prev.getMonth() + 1);
      if (next.getFullYear() > 2100) return prev;
      return next;
    });
  };

  const prevMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1));
  };

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const monthName = new Intl.DateTimeFormat('vi-VN', { month: 'long', year: 'numeric' }).format(currentDate);

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: (firstDay + 6) % 7 }, (_, i) => i); // Adjust to start with Monday (Thứ 2)

  const weekDays = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

  return (
    <section id="schedule" className="min-h-screen py-32 bg-black border-t border-white/5 flex flex-col items-center overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <h2 className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.3em] mb-4">{t('nav.schedule')}</h2>
            <p className="text-5xl font-bold text-white tracking-tighter uppercase">{t('schedule.title')}</p>
          </div>

          <div className="flex bg-white/5 p-1 rounded-sm border border-white/10">
            {groups.map((group) => (
              <button
                key={group.id}
                onClick={() => setSelectedGroup(group.id as any)}
                className={`px-6 py-2 text-[10px] font-bold uppercase tracking-widest transition-all rounded-sm ${
                  selectedGroup === group.id 
                    ? (group.id === '246' ? 'bg-blue-600 text-white' : group.id === '357' ? 'bg-yellow-600 text-black' : 'bg-white text-black')
                    : 'text-gray-500 hover:text-white'
                }`}
              >
                {group.label}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto w-full">
          {/* Calendar UI */}
          <div className="bg-black border-2 border-[#39FF14]/20 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(57,255,20,0.1)]">
            {/* Calendar Header */}
            <div className="bg-black px-8 py-8 flex items-center justify-between border-b-4 border-[#39FF14]">
              <button 
                onClick={prevMonth} 
                className="p-3 hover:bg-[#39FF14]/10 rounded-full transition-all text-[#39FF14] active:scale-95"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <div className="text-center">
                <h3 className="text-3xl font-black text-[#39FF14] uppercase tracking-[0.2em]">
                  {monthName}
                </h3>
              </div>
              <button 
                onClick={nextMonth} 
                className="p-3 hover:bg-[#39FF14]/10 rounded-full transition-all text-[#39FF14] active:scale-95"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Calendar Grid */}
            <div className="p-4 md:p-8">
              <div className="grid grid-cols-7 gap-1">
                {weekDays.map(day => (
                  <div key={day} className="py-6 text-[11px] font-black text-[#39FF14]/60 uppercase tracking-widest text-center">
                    {day}
                  </div>
                ))}
                
                {blanks.map(i => (
                  <div key={`blank-${i}`} className="aspect-[4/5] opacity-5 bg-white/5 rounded-sm" />
                ))}

                {days.map(day => {
                  const date = new Date(year, month, day);
                  const isTraining = isTrainingDay(date);
                  const isToday = new Date().toDateString() === date.toDateString();
                  const dayOfWeek = date.getDay();
                  
                  let cellStyle = "bg-[#39FF14]/5";
                  let textColor = "text-gray-500";
                  let borderColor = "border-[#39FF14]/10";

                  if (isTraining) {
                    if (dayOfWeek === 1 || dayOfWeek === 3 || dayOfWeek === 5) {
                      cellStyle = "bg-blue-600/10";
                      textColor = "text-blue-400";
                      borderColor = "border-blue-600/30";
                    } else if (dayOfWeek === 2 || dayOfWeek === 4 || dayOfWeek === 6) {
                      cellStyle = "bg-yellow-600/10";
                      textColor = "text-yellow-400";
                      borderColor = "border-yellow-600/30";
                    }
                  }

                  return (
                    <div 
                      key={day} 
                      className={`aspect-[4/5] relative p-2 border flex flex-col items-center justify-center transition-all duration-500 group rounded-sm ${
                        isTraining ? `${cellStyle} ${borderColor} scale-[0.98]` : 'border-white/5 hover:bg-[#39FF14]/5'
                      }`}
                    >
                      <span className={`text-xl font-mono transition-colors ${
                        isToday ? 'bg-red-600 text-white w-10 h-10 flex items-center justify-center rounded-full font-black shadow-lg shadow-red-600/50' : 
                        isTraining ? 'font-black' : textColor
                      }`}>
                        {day}
                      </span>
                      
                      {isTraining && (
                        <div className="mt-2 flex gap-0.5">
                          <div className={`w-1.5 h-1.5 rounded-full ${
                            dayOfWeek === 1 || dayOfWeek === 3 || dayOfWeek === 5 ? 'bg-blue-500' : 'bg-yellow-500'
                          }`} />
                        </div>
                      )}

                      {/* Tooltip for class time */}
                      {isTraining && (
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 flex items-center justify-center bg-black/90 backdrop-blur-md transition-all duration-300 pointer-events-none rounded-sm z-10">
                          <div className="text-center">
                            <span className="text-[10px] font-black uppercase text-white tracking-widest block mb-1">
                              {dayOfWeek === 1 || dayOfWeek === 3 || dayOfWeek === 5 ? 'Lớp 2-4-6' : 'Lớp 3-5-7'}
                            </span>
                            <span className="text-xs font-mono text-blue-400 font-bold">
                              18:30 - 20:00
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 border border-blue-900/30 bg-blue-950/5 rounded-sm">
              <h4 className="text-blue-500 font-bold text-xs uppercase tracking-widest mb-4">Lớp 2 - 4 - 6</h4>
              <div className="flex items-center text-white font-mono text-xl font-bold">
                18:30 - 20:00
              </div>
            </div>
            <div className="p-8 border border-yellow-900/30 bg-yellow-950/5 rounded-sm">
              <h4 className="text-yellow-500 font-bold text-xs uppercase tracking-widest mb-4">Lớp 3 - 5 - 7</h4>
              <div className="flex items-center text-white font-mono text-xl font-bold">
                18:30 - 20:00
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
