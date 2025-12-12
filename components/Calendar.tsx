import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle, RefreshCw, AlertCircle } from 'lucide-react';
import { fetchExternalCalendar } from '../services/scraperService';
import { CalendarDay } from '../types';

const Calendar: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [calendarDays, setCalendarDays] = useState<CalendarDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncStatus, setSyncStatus] = useState<'synced' | 'error' | 'loading'>('loading');

  // Reservas internas manuais (exemplo)
  // Caso não use banco de dados ainda, mantenha vazio ou adicione strings 'YYYY-MM-DD'
  const internalReservations: string[] = [];

  const getMonthData = async () => {
    setLoading(true);
    setSyncStatus('loading');
    
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth() + 1; // 1-12

    try {
      // 1. Busca dados do NoSiteDaFesta
      const externalData = await fetchExternalCalendar(year, month);
      
      // 2. Cria conjunto único de dias reservados (Interno + Externo)
      const allReservedSet = new Set([
        ...internalReservations, 
        ...externalData.reserved
      ]);
      
      // 3. Monta estrutura do calendário visual
      const daysInMonth = new Date(year, month, 0).getDate();
      const firstDayIndex = new Date(year, month - 1, 1).getDay(); // 0 = Dom, 1 = Seg...
      
      const days: CalendarDay[] = [];

      // Preenchimento vazio do mês anterior
      for (let i = 0; i < firstDayIndex; i++) {
        days.push({ date: '', status: 'available', isCurrentMonth: false });
      }

      // Dias do mês atual
      for (let d = 1; d <= daysInMonth; d++) {
        const dateStr = `${year}-${month.toString().padStart(2, '0')}-${d.toString().padStart(2, '0')}`;
        
        let status: 'available' | 'reserved' | 'pending' = 'available';

        if (allReservedSet.has(dateStr)) {
          status = 'reserved';
        }

        days.push({
          date: dateStr,
          status,
          isCurrentMonth: true
        });
      }

      setCalendarDays(days);
      setSyncStatus('synced');
    } catch (err) {
      console.error("Falha ao sincronizar calendário", err);
      setSyncStatus('error');
      // Mesmo com erro, gera os dias como disponíveis para não quebrar o layout
      generateFallbackDays(year, month);
    } finally {
      setLoading(false);
    }
  };

  // Fallback caso a API falhe: gera dias vazios/disponíveis
  const generateFallbackDays = (year: number, month: number) => {
    const daysInMonth = new Date(year, month, 0).getDate();
    const firstDayIndex = new Date(year, month - 1, 1).getDay();
    const days: CalendarDay[] = [];
    
    for (let i = 0; i < firstDayIndex; i++) {
        days.push({ date: '', status: 'available', isCurrentMonth: false });
    }
    for (let d = 1; d <= daysInMonth; d++) {
        days.push({
          date: `${year}-${month}-${d}`,
          status: 'available',
          isCurrentMonth: true
        });
    }
    setCalendarDays(days);
  };

  useEffect(() => {
    getMonthData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentDate]);

  const changeMonth = (offset: number) => {
    const newDate = new Date(currentDate.getTime());
    newDate.setMonth(newDate.getMonth() + offset);
    
    const today = new Date();
    const startOfCurrentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    
    // Impede voltar para antes do mês atual
    if (newDate < startOfCurrentMonth && offset < 0) return;

    setCurrentDate(newDate);
  };

  const monthName = currentDate.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
  
  const today = new Date();
  const startOfCurrentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const canGoBack = currentDate > startOfCurrentMonth;

  return (
    <section id="calendario" className="py-20 bg-white scroll-mt-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-10">
          <h2 className="font-brand text-3xl md:text-4xl font-bold text-brand-dark mb-4 tracking-wide">Verifique a Disponibilidade</h2>
          <div className="w-20 h-1 bg-brand-green mx-auto rounded-full"></div>
        </div>

        <div className="bg-brand-gray rounded-3xl p-6 md:p-10 shadow-lg border border-gray-100">
          {/* Controls */}
          <div className="flex items-center justify-between mb-8">
            <button 
                onClick={() => changeMonth(-1)} 
                disabled={!canGoBack}
                className={`p-2 rounded-full transition-colors ${!canGoBack ? 'opacity-30 cursor-not-allowed' : 'hover:bg-white text-brand-dark'}`}
            >
              <ChevronLeft size={24} />
            </button>
            <h3 className="text-xl md:text-2xl font-bold capitalize text-brand-dark font-brand">{monthName}</h3>
            <button onClick={() => changeMonth(1)} className="p-2 hover:bg-white rounded-full transition-colors">
              <ChevronRight className="text-brand-dark" size={24} />
            </button>
          </div>

          {/* Sync Status Badge */}
          <div className="flex justify-center mb-6">
            <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border ${
               syncStatus === 'synced' ? 'bg-green-50 text-green-700 border-green-200' : 
               syncStatus === 'error' ? 'bg-red-50 text-red-700 border-red-200' :
               'bg-gray-100 text-gray-500'
            }`}>
              {syncStatus === 'loading' && <RefreshCw className="animate-spin w-3 h-3" />}
              {syncStatus === 'synced' && <CheckCircle className="w-3 h-3" />}
              {syncStatus === 'error' && <AlertCircle className="w-3 h-3" />}
              
              {syncStatus === 'synced' ? 'Sincronizado com NoSiteDaFesta' : 
               syncStatus === 'error' ? 'Erro ao sincronizar (mostrando padrão)' :
               'Atualizando...'}
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2 md:gap-4 mb-6">
            {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(day => (
              <div key={day} className="text-center font-bold text-slate-400 text-sm font-brand">{day}</div>
            ))}
            
            {loading ? (
               // Skeleton loading
               Array.from({ length: 35 }).map((_, i) => (
                 <div key={i} className="aspect-square bg-gray-200 rounded-xl animate-pulse"></div>
               ))
            ) : (
              calendarDays.map((day, idx) => {
                if (!day.isCurrentMonth) return <div key={idx} className="aspect-square"></div>;
                
                const dateNum = parseInt(day.date.split('-')[2], 10);
                
                // Definição de estilos baseados no status
                let containerClass = 'bg-green-100 text-green-800 border-green-200 hover:bg-green-200'; // Default Available
                let label = 'Disponível';

                if (day.status === 'reserved') {
                  containerClass = 'bg-red-100 text-red-800 border-red-200 cursor-not-allowed opacity-80';
                  label = 'Reservado';
                } else if (day.status === 'pending') {
                  containerClass = 'bg-yellow-100 text-yellow-800 border-yellow-200';
                  label = 'Pendente';
                }

                return (
                  <div 
                    key={idx} 
                    className={`aspect-square flex flex-col items-center justify-center rounded-xl border text-sm md:text-base font-semibold transition-all ${containerClass}`}
                    title={label}
                  >
                    {dateNum}
                  </div>
                );
              })
            )}
          </div>

          {/* Legenda */}
          <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-green-100 border border-green-200"></div>
              <span>Disponível</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-red-100 border border-red-200"></div>
              <span>Reservado</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Calendar;