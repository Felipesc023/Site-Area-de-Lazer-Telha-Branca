import { ScraperResult } from '../types';

/**
 * --------------------------------------------------------------------------
 * INTEGRAÇÃO COM NOSITEDAFESTA (CORRIGIDO PARA CLASSE 'RESERVADO')
 * --------------------------------------------------------------------------
 */

const TARGET_URL = 'https://www.nositedafesta.com.br/area-de-lazer-telha-branca/';
// Proxy para evitar CORS e Cache
const PROXY_BASE = 'https://api.allorigins.win/raw?url='; 

// Mapa de meses (chaves normalizadas para minúsculo e sem acento)
const MONTH_MAP: { [key: string]: number } = {
  'janeiro': 1, 'fevereiro': 2, 'marco': 3, 'abril': 4, 'maio': 5, 'junho': 6,
  'julho': 7, 'agosto': 8, 'setembro': 9, 'outubro': 10, 'novembro': 11, 'dezembro': 12
};

const pad2 = (num: number): string => num.toString().padStart(2, '0');

/**
 * Normaliza string: minúsculas, sem acentos, sem espaços extras.
 */
const normalizeText = (text: string): string => {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
};

/**
 * Processa o HTML bruto retornado pelo proxy
 */
const parseHTML = (htmlContent: string): ScraperResult[] => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlContent, 'text/html');
  const results: ScraperResult[] = [];
  
  const now = new Date();
  // Data de corte: Primeiro dia do mês atual
  const currentMonthDate = new Date(now.getFullYear(), now.getMonth(), 1); 
  currentMonthDate.setHours(0, 0, 0, 0);

  // Busca o container principal e todas as divs .calendario dentro dele
  const boxCalendario = doc.getElementById('box_calendario');
  if (!boxCalendario) {
    console.warn('Container #box_calendario não encontrado.');
    return [];
  }

  const calendarDivs = boxCalendario.querySelectorAll('.calendario');

  calendarDivs.forEach((div) => {
    // 1. Identificar Mês e Ano no SPAN
    // Ex: <span>Dezembro - 2025</span>
    const span = div.querySelector('span');
    if (!span || !span.textContent) return;

    const spanText = span.textContent.trim();
    // Separa "Mês" de "Ano" pelo hífen
    const parts = spanText.split('-');
    
    if (parts.length < 2) return;

    const rawMonthName = parts[0].trim(); // ex: "Dezembro"
    const yearStr = parts[1].trim();      // ex: "2025"
    
    const normalizedMonth = normalizeText(rawMonthName); // ex: "dezembro"
    const monthNum = MONTH_MAP[normalizedMonth];
    const year = parseInt(yearStr, 10);

    // Validação básica
    if (!monthNum || isNaN(year)) return;

    // 2. Ignorar meses passados
    const thisCalendarDate = new Date(year, monthNum - 1, 1);
    if (thisCalendarDate < currentMonthDate) {
      return; 
    }

    // 3. Extrair dias reservados
    const monthKey = `${year}-${pad2(monthNum)}`;
    const reservedDays: string[] = [];
    
    // Seleciona todos os TDs da tabela deste mês
    const tds = div.querySelectorAll('td');

    tds.forEach((td) => {
      // Tenta ler o número do dia
      const dayText = td.textContent?.trim();
      const day = parseInt(dayText || '0', 10);

      // Se não for número válido (ex: células vazias de preenchimento), pula
      if (isNaN(day) || day <= 0) return;

      // REGRA CRUCIAL:
      // Verifica se a classe contém "reservado"
      const classAttr = td.getAttribute('class') || '';
      
      // Verifica tanto className property quanto getAttribute para garantir
      if (classAttr.includes('reservado')) {
        reservedDays.push(`${monthKey}-${pad2(day)}`);
      }
    });

    results.push({
      month: monthKey,
      reserved: reservedDays
    });
  });

  return results;
};

/**
 * Busca disponibilidade completa
 */
export const getAvailability = async (): Promise<ScraperResult[]> => {
  try {
    // Adiciona timestamp para evitar cache agressivo do proxy
    const uniqueUrl = `${PROXY_BASE}${encodeURIComponent(TARGET_URL)}&timestamp=${new Date().getTime()}`;
    
    const response = await fetch(uniqueUrl);
    if (!response.ok) throw new Error('Erro ao acessar fonte de dados externa');
    
    const html = await response.text();
    return parseHTML(html);
  } catch (error) {
    console.error('Erro no scraper:', error);
    return [];
  }
};

/**
 * Função helper para uso no componente
 */
export const fetchExternalCalendar = async (year: number, month: number): Promise<ScraperResult> => {
  const allResults = await getAvailability();
  
  const targetKey = `${year}-${pad2(month)}`;
  const found = allResults.find(r => r.month === targetKey);

  return found || { month: targetKey, reserved: [] };
};