import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, 
  Trophy, 
  RefreshCw, 
  Zap, 
  Info, 
  ChevronRight, 
  Beaker, 
  CheckCircle2, 
  AlertCircle,
  LayoutGrid
} from 'lucide-react';

// --- DATASET ---
const elementsData = [
  { n: 1, s: "H", name: "Hidrogjeni", mass: "1.008", cat: "nonmetal", x: 1, y: 1 },
  { n: 2, s: "He", name: "Heliumi", mass: "4.0026", cat: "noble-gas", x: 18, y: 1 },
  { n: 3, s: "Li", name: "Litiumi", mass: "6.94", cat: "alkali-metal", x: 1, y: 2 },
  { n: 4, s: "Be", name: "Beriliumi", mass: "9.0122", cat: "alkaline-earth", x: 2, y: 2 },
  { n: 5, s: "B", name: "Bori", mass: "10.81", cat: "metalloid", x: 13, y: 2 },
  { n: 6, s: "C", name: "Karboni", mass: "12.011", cat: "nonmetal", x: 14, y: 2 },
  { n: 7, s: "N", name: "Azoti", mass: "14.007", cat: "nonmetal", x: 15, y: 2 },
  { n: 8, s: "O", name: "Oksigjeni", mass: "15.999", cat: "nonmetal", x: 16, y: 2 },
  { n: 9, s: "F", name: "Fluori", mass: "18.998", cat: "nonmetal", x: 17, y: 2 },
  { n: 10, s: "Ne", name: "Neoni", mass: "20.180", cat: "noble-gas", x: 18, y: 2 },
  { n: 11, s: "Na", name: "Natriumi", mass: "22.990", cat: "alkali-metal", x: 1, y: 3 },
  { n: 12, s: "Mg", name: "Magnezi", mass: "24.305", cat: "alkaline-earth", x: 2, y: 3 },
  { n: 13, s: "Al", name: "Alumini", mass: "26.982", cat: "post-transition", x: 13, y: 3 },
  { n: 14, s: "Si", name: "Silici", mass: "28.085", cat: "metalloid", x: 14, y: 3 },
  { n: 15, s: "P", name: "Fosfori", mass: "30.974", cat: "nonmetal", x: 15, y: 3 },
  { n: 16, s: "S", name: "Squfuri", mass: "32.06", cat: "nonmetal", x: 16, y: 3 },
  { n: 17, s: "Cl", name: "Klori", mass: "35.45", cat: "nonmetal", x: 17, y: 3 },
  { n: 18, s: "Ar", name: "Argoni", mass: "39.948", cat: "noble-gas", x: 18, y: 3 },
  { n: 19, s: "K", name: "Kaliumi", mass: "39.098", cat: "alkali-metal", x: 1, y: 4 },
  { n: 20, s: "Ca", name: "Kalciumi", mass: "40.078", cat: "alkaline-earth", x: 2, y: 4 },
  { n: 21, s: "Sc", name: "Skandiumi", mass: "44.956", cat: "transition", x: 3, y: 4 },
  { n: 22, s: "Ti", name: "Titani", mass: "47.867", cat: "transition", x: 4, y: 4 },
  { n: 23, s: "V", name: "Vanadiumi", mass: "50.942", cat: "transition", x: 5, y: 4 },
  { n: 24, s: "Cr", name: "Kromi", mass: "51.996", cat: "transition", x: 6, y: 4 },
  { n: 25, s: "Mn", name: "Mangani", mass: "54.938", cat: "transition", x: 7, y: 4 },
  { n: 26, s: "Fe", name: "Hekuri", mass: "55.845", cat: "transition", x: 8, y: 4 },
  { n: 27, s: "Co", name: "Kobalti", mass: "58.933", cat: "transition", x: 9, y: 4 },
  { n: 28, s: "Ni", name: "Nikeli", mass: "58.693", cat: "transition", x: 10, y: 4 },
  { n: 29, s: "Cu", name: "Bakri", mass: "63.546", cat: "transition", x: 11, y: 4 },
  { n: 30, s: "Zn", name: "Zinku", mass: "65.38", cat: "transition", x: 12, y: 4 },
  { n: 31, s: "Ga", name: "Galiumi", mass: "69.723", cat: "post-transition", x: 13, y: 4 },
  { n: 32, s: "Ge", name: "Gjermaniumi", mass: "72.630", cat: "metalloid", x: 14, y: 4 },
  { n: 33, s: "As", name: "Arseniku", mass: "74.922", cat: "metalloid", x: 15, y: 4 },
  { n: 34, s: "Se", name: "Seleni", mass: "78.971", cat: "nonmetal", x: 16, y: 4 },
  { n: 35, s: "Br", name: "Bromi", mass: "79.904", cat: "nonmetal", x: 17, y: 4 },
  { n: 36, s: "Kr", name: "Kriptoni", mass: "83.798", cat: "noble-gas", x: 18, y: 4 },
  { n: 37, s: "Rb", name: "Rubidiumi", mass: "85.468", cat: "alkali-metal", x: 1, y: 5 },
  { n: 38, s: "Sr", name: "Stronciumi", mass: "87.62", cat: "alkaline-earth", x: 2, y: 5 },
  { n: 39, s: "Y", name: "Itriumi", mass: "88.906", cat: "transition", x: 3, y: 5 },
  { n: 40, s: "Zr", name: "Zirkoniumi", mass: "91.224", cat: "transition", x: 4, y: 5 },
  { n: 41, s: "Nb", name: "Niobiumi", mass: "92.906", cat: "transition", x: 5, y: 5 },
  { n: 42, s: "Mo", name: "Molibdeni", mass: "95.95", cat: "transition", x: 6, y: 5 },
  { n: 43, s: "Tc", name: "Tekneciumi", mass: "(98)", cat: "transition", x: 7, y: 5 },
  { n: 44, s: "Ru", name: "Ruteniumi", mass: "101.07", cat: "transition", x: 8, y: 5 },
  { n: 45, s: "Rh", name: "Rodiumi", mass: "102.91", cat: "transition", x: 9, y: 5 },
  { n: 46, s: "Pd", name: "Paladiumi", mass: "106.42", cat: "transition", x: 10, y: 5 },
  { n: 47, s: "Ag", name: "Argjendi", mass: "107.87", cat: "transition", x: 11, y: 5 },
  { n: 48, s: "Cd", name: "Kadmiumi", mass: "112.41", cat: "transition", x: 12, y: 5 },
  { n: 49, s: "In", name: "Indiumi", mass: "114.82", cat: "post-transition", x: 13, y: 5 },
  { n: 50, s: "Sn", name: "Kallaji", mass: "118.71", cat: "post-transition", x: 14, y: 5 },
  { n: 51, s: "Sb", name: "Antimoni", mass: "121.76", cat: "metalloid", x: 15, y: 5 },
  { n: 52, s: "Te", name: "Teluri", mass: "127.60", cat: "metalloid", x: 16, y: 5 },
  { n: 53, s: "I", name: "Jodi", mass: "126.90", cat: "nonmetal", x: 17, y: 5 },
  { n: 54, s: "Xe", name: "Ksenoni", mass: "131.29", cat: "noble-gas", x: 18, y: 5 },
  { n: 55, s: "Cs", name: "Ceziumi", mass: "132.91", cat: "alkali-metal", x: 1, y: 6 },
  { n: 56, s: "Ba", name: "Bariumi", mass: "137.33", cat: "alkaline-earth", x: 2, y: 6 },
  { n: 57, s: "La", name: "Lantani", mass: "138.91", cat: "lanthanide", x: 4, y: 9 },
  { n: 58, s: "Ce", name: "Ceriumi", mass: "140.12", cat: "lanthanide", x: 5, y: 9 },
  { n: 59, s: "Pr", name: "Prazeodimi", mass: "140.91", cat: "lanthanide", x: 6, y: 9 },
  { n: 60, s: "Nd", name: "Neodimi", mass: "144.24", cat: "lanthanide", x: 7, y: 9 },
  { n: 61, s: "Pm", name: "Prometiumi", mass: "(145)", cat: "lanthanide", x: 8, y: 9 },
  { n: 62, s: "Sm", name: "Samariumi", mass: "150.36", cat: "lanthanide", x: 9, y: 9 },
  { n: 63, s: "Eu", name: "Europiumi", mass: "151.96", cat: "lanthanide", x: 10, y: 9 },
  { n: 64, s: "Gd", name: "Gadoliniumi", mass: "157.25", cat: "lanthanide", x: 11, y: 9 },
  { n: 65, s: "Tb", name: "Terbiumi", mass: "158.93", cat: "lanthanide", x: 12, y: 9 },
  { n: 66, s: "Dy", name: "Disproziumi", mass: "162.50", cat: "lanthanide", x: 13, y: 9 },
  { n: 67, s: "Ho", name: "Holmiumi", mass: "164.93", cat: "lanthanide", x: 14, y: 9 },
  { n: 68, s: "Er", name: "Erbiumi", mass: "167.26", cat: "lanthanide", x: 15, y: 9 },
  { n: 69, s: "Tm", name: "Tuliumi", mass: "168.93", cat: "lanthanide", x: 16, y: 9 },
  { n: 70, s: "Yb", name: "Iterbiumi", mass: "173.05", cat: "lanthanide", x: 17, y: 9 },
  { n: 71, s: "Lu", name: "Luteciumi", mass: "174.97", cat: "lanthanide", x: 18, y: 9 },
  { n: 72, s: "Hf", name: "Hafniumi", mass: "178.49", cat: "transition", x: 4, y: 6 },
  { n: 73, s: "Ta", name: "Tantali", mass: "180.95", cat: "transition", x: 5, y: 6 },
  { n: 74, s: "W", name: "Volframi", mass: "183.84", cat: "transition", x: 6, y: 6 },
  { n: 75, s: "Re", name: "Reniumi", mass: "186.21", cat: "transition", x: 7, y: 6 },
  { n: 76, s: "Os", name: "Osmiumi", mass: "190.23", cat: "transition", x: 8, y: 6 },
  { n: 77, s: "Ir", name: "Iridiumi", mass: "192.22", cat: "transition", x: 9, y: 6 },
  { n: 78, s: "Pt", name: "Platina", mass: "195.08", cat: "transition", x: 10, y: 6 },
  { n: 79, s: "Au", name: "Ari", mass: "196.97", cat: "transition", x: 11, y: 6 },
  { n: 80, s: "Hg", name: "Mërkuri", mass: "200.59", cat: "transition", x: 12, y: 6 },
  { n: 81, s: "Tl", name: "Taliumi", mass: "204.38", cat: "post-transition", x: 13, y: 6 },
  { n: 82, s: "Pb", name: "Plumbi", mass: "207.2", cat: "post-transition", x: 14, y: 6 },
  { n: 83, s: "Bi", name: "Bismuti", mass: "208.98", cat: "post-transition", x: 15, y: 6 },
  { n: 84, s: "Po", name: "Poloniumi", mass: "(209)", cat: "post-transition", x: 16, y: 6 },
  { n: 85, s: "At", name: "Astatini", mass: "(210)", cat: "metalloid", x: 17, y: 6 },
  { n: 86, s: "Rn", name: "Radoni", mass: "(222)", cat: "noble-gas", x: 18, y: 6 },
  { n: 87, s: "Fr", name: "Fransiumi", mass: "(223)", cat: "alkali-metal", x: 1, y: 7 },
  { n: 88, s: "Ra", name: "Radiumi", mass: "(226)", cat: "alkaline-earth", x: 2, y: 7 },
  { n: 89, s: "Ac", name: "Aktiniumi", mass: "(227)", cat: "actinide", x: 4, y: 10 },
  { n: 90, s: "Th", name: "Toriumi", mass: "232.04", cat: "actinide", x: 5, y: 10 },
  { n: 91, s: "Pa", name: "Protaktiniumi", mass: "231.04", cat: "actinide", x: 6, y: 10 },
  { n: 92, s: "U", name: "Uraniumi", mass: "238.03", cat: "actinide", x: 7, y: 10 },
  { n: 93, s: "Np", name: "Neptuniumi", mass: "(237)", cat: "actinide", x: 8, y: 10 },
  { n: 94, s: "Pu", name: "Plutoniumi", mass: "(244)", cat: "actinide", x: 9, y: 10 },
  { n: 95, s: "Am", name: "Americiumi", mass: "(243)", cat: "actinide", x: 10, y: 10 },
  { n: 96, s: "Cm", name: "Kuriumi", mass: "(247)", cat: "actinide", x: 11, y: 10 },
  { n: 97, s: "Bk", name: "Berkeliumi", mass: "(247)", cat: "actinide", x: 12, y: 10 },
  { n: 98, s: "Cf", name: "Kaliforniumi", mass: "(251)", cat: "actinide", x: 13, y: 10 },
  { n: 99, s: "Es", name: "Einsteiniumi", mass: "(252)", cat: "actinide", x: 14, y: 10 },
  { n: 100, s: "Fm", name: "Fermiumi", mass: "(257)", cat: "actinide", x: 15, y: 10 },
  { n: 101, s: "Md", name: "Mendeleviumi", mass: "(258)", cat: "actinide", x: 16, y: 10 },
  { n: 102, s: "No", name: "Nobeliumi", mass: "(259)", cat: "actinide", x: 17, y: 10 },
  { n: 103, s: "Lr", name: "Laurenciumi", mass: "(262)", cat: "actinide", x: 18, y: 10 },
  { n: 104, s: "Rf", name: "Rutherfordiumi", mass: "(267)", cat: "transition", x: 4, y: 7 },
  { n: 105, s: "Db", name: "Dubniumi", mass: "(270)", cat: "transition", x: 5, y: 7 },
  { n: 106, s: "Sg", name: "Seaborgiumi", mass: "(271)", cat: "transition", x: 6, y: 7 },
  { n: 107, s: "Bh", name: "Bohriumi", mass: "(270)", cat: "transition", x: 7, y: 7 },
  { n: 108, s: "Hs", name: "Hasiumi", mass: "(277)", cat: "transition", x: 8, y: 7 },
  { n: 109, s: "Mt", name: "Meitneriumi", mass: "(276)", cat: "transition", x: 9, y: 7 },
  { n: 110, s: "Ds", name: "Darmstadtiumi", mass: "(281)", cat: "transition", x: 10, y: 7 },
  { n: 111, s: "Rg", name: "Roentgeniumi", mass: "(280)", cat: "transition", x: 11, y: 7 },
  { n: 112, s: "Cn", name: "Kopernikiumi", mass: "(285)", cat: "transition", x: 12, y: 7 },
  { n: 113, s: "Nh", name: "Nihoniumi", mass: "(284)", cat: "post-transition", x: 13, y: 7 },
  { n: 114, s: "Fl", name: "Fleroviumi", mass: "(289)", cat: "post-transition", x: 14, y: 7 },
  { n: 115, s: "Mc", name: "Moskoviumi", mass: "(288)", cat: "post-transition", x: 15, y: 7 },
  { n: 116, s: "Lv", name: "Livermoriumi", mass: "(293)", cat: "post-transition", x: 16, y: 7 },
  { n: 117, s: "Ts", name: "Tennessine", mass: "(294)", cat: "metalloid", x: 17, y: 7 },
  { n: 118, s: "Og", name: "Oganesson", mass: "(294)", cat: "noble-gas", x: 18, y: 7 },
];

const categoryColors = {
  "alkali-metal": "bg-rose-500 text-white border-rose-600 shadow-rose-200",
  "alkaline-earth": "bg-orange-500 text-white border-orange-600 shadow-orange-200",
  "transition": "bg-indigo-500 text-white border-indigo-600 shadow-indigo-200",
  "post-transition": "bg-emerald-500 text-white border-emerald-600 shadow-emerald-200",
  "metalloid": "bg-amber-400 text-amber-950 border-amber-500 shadow-amber-100",
  "nonmetal": "bg-sky-500 text-white border-sky-600 shadow-sky-200",
  "noble-gas": "bg-fuchsia-500 text-white border-fuchsia-600 shadow-fuchsia-200",
  "lanthanide": "bg-teal-400 text-teal-950 border-teal-500 shadow-teal-100",
  "actinide": "bg-violet-400 text-violet-950 border-violet-500 shadow-violet-100",
};

const categoryLabels = {
  "alkali-metal": "Metale Alkaline",
  "alkaline-earth": "Metale Alkalino-Tokesore",
  "transition": "Metale Kalimtare",
  "post-transition": "Metale pas Kalimtare",
  "metalloid": "Metaloidë",
  "nonmetal": "Jometale",
  "noble-gas": "Gazra Fisnikë",
  "lanthanide": "Lantanidet",
  "actinide": "Aktinidet",
};

// --- COMPONENTS ---

export default function PeriodicApp() {
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [isChallengeMode, setIsChallengeMode] = useState(false);
  const [targetElement, setTargetElement] = useState(null);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);

  // Filter logic
  const filteredElements = useMemo(() => {
    if (!search) return elementsData;
    const s = search.toLowerCase();
    return elementsData.filter(el => 
      el.name.toLowerCase().includes(s) || 
      el.s.toLowerCase().includes(s) ||
      el.n.toString() === s
    );
  }, [search]);

  // Challenge Logic
  const startChallenge = () => {
    const random = elementsData[Math.floor(Math.random() * elementsData.length)];
    setTargetElement(random);
    setIsChallengeMode(true);
    setFeedback(null);
    setSelected(null);
  };

  const handleElementClick = (el) => {
    if (isChallengeMode) {
      if (el.n === targetElement.n) {
        setScore(s => s + 1);
        setFeedback({ type: 'success', msg: `Saktë! Ky është ${el.name}.` });
        setTimeout(startChallenge, 1500);
      } else {
        setFeedback({ type: 'error', msg: `Gabim! Ky është ${el.name}, provo përsëri.` });
      }
    } else {
      setSelected(el);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-indigo-100">
      {/* Top Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-200">
              <Beaker className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight text-slate-900">CHEMISTRY PRO</h1>
              <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">Tabela Periodike v2.0</p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text"
                placeholder="Kërko emrin, simbolin ose numrin..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-100 border-none rounded-full text-sm focus:ring-2 focus:ring-indigo-500 transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                disabled={isChallengeMode}
              />
            </div>
            
            <button 
              onClick={() => isChallengeMode ? setIsChallengeMode(false) : startChallenge()}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-sm transition-all shadow-sm ${
                isChallengeMode 
                ? 'bg-rose-100 text-rose-600 hover:bg-rose-200' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-indigo-200'
              }`}
            >
              {isChallengeMode ? <RefreshCw size={16} /> : <Trophy size={16} />}
              {isChallengeMode ? 'Mbyll Sfidën' : 'Challenge'}
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-[1600px] mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: The Table */}
        <div className="lg:col-span-9 space-y-6">
          
          {/* Challenge Banner */}
          {isChallengeMode && targetElement && (
            <div className="bg-white border-2 border-indigo-500 rounded-3xl p-6 shadow-xl animate-in zoom-in-95 duration-300 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-indigo-50 rounded-2xl flex items-center justify-center border-2 border-indigo-100">
                  <span className="text-4xl font-black text-indigo-600">?</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Gjej Elementin</h3>
                  <p className="text-2xl font-black text-slate-900">
                    Gjej elementin me numër atomik: <span className="text-indigo-600 underline decoration-indigo-200 underline-offset-4">{targetElement.n}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-8">
                <div className="text-center">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Pikët</p>
                  <p className="text-3xl font-black text-indigo-600">{score}</p>
                </div>
                {feedback && (
                  <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm animate-bounce ${
                    feedback.type === 'success' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                  }`}>
                    {feedback.type === 'success' ? <CheckCircle2 size={18}/> : <AlertCircle size={18}/>}
                    {feedback.msg}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Table Grid */}
          <div className="bg-white p-6 md:p-10 rounded-[2.5rem] shadow-sm border border-slate-200 overflow-x-auto">
            <div className="min-w-[900px] grid grid-cols-18 gap-1.5 relative">
              {elementsData.map(el => {
                const isMatch = search && filteredElements.some(f => f.n === el.n);
                const isSelected = selected?.n === el.n;
                const isDimmed = search && !isMatch;

                return (
                  <div 
                    key={el.n}
                    onClick={() => handleElementClick(el)}
                    className={`
                      relative flex flex-col items-center justify-center cursor-pointer transition-all duration-300
                      border-b-4 rounded-xl shadow-sm group
                      ${categoryColors[el.cat]}
                      ${isSelected ? 'scale-110 z-30 ring-4 ring-slate-900 ring-offset-4' : 'hover:scale-110 hover:z-20'}
                      ${isDimmed ? 'opacity-10 grayscale scale-90' : 'opacity-100'}
                      w-full aspect-square
                    `}
                    style={{ gridColumn: el.x, gridRow: el.y }}
                  >
                    <span className="absolute top-1 left-1.5 text-[0.6rem] font-black opacity-60">{el.n}</span>
                    <span className="text-lg font-black leading-none group-hover:scale-110 transition-transform">{el.s}</span>
                    <span className="hidden xl:block text-[0.5rem] font-bold mt-1 truncate w-full text-center px-1 opacity-90">{el.name}</span>
                  </div>
                );
              })}

              {/* Decorative Center Info */}
              {!isChallengeMode && !search && (
                <div className="col-start-3 col-end-13 row-start-1 row-end-4 flex flex-col items-center justify-center pointer-events-none opacity-5">
                  <LayoutGrid size={120} className="text-slate-900" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Details Panel */}
        <div className="lg:col-span-3">
          <div className="sticky top-28 space-y-6">
            
            {/* Element Detail Card */}
            <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
              {selected ? (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className={`p-8 ${categoryColors[selected.cat]} border-none rounded-b-[2.5rem] shadow-lg`}>
                    <div className="flex justify-between items-start mb-6">
                      <span className="text-2xl font-black opacity-40">#{selected.n}</span>
                      <div className="bg-white/20 backdrop-blur-md p-2 rounded-lg">
                        <Zap size={20} />
                      </div>
                    </div>
                    <h2 className="text-6xl font-black mb-2 tracking-tighter">{selected.s}</h2>
                    <p className="text-xl font-bold opacity-90">{selected.name}</p>
                  </div>

                  <div className="p-8 space-y-6">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-slate-50 p-4 rounded-2xl">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Masa</p>
                        <p className="text-lg font-mono font-bold text-slate-700">{selected.mass}</p>
                      </div>
                      <div className="bg-slate-50 p-4 rounded-2xl">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Kategoria</p>
                        <p className="text-[10px] font-bold text-indigo-600 leading-tight">{categoryLabels[selected.cat]}</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                        <Info size={14} className="text-indigo-500" /> Informacione
                      </h4>
                      <div className="space-y-2">
                        {[
                          { l: 'Perioda', v: selected.y > 7 ? selected.y - 2 : selected.y },
                          { l: 'Grupi', v: selected.x },
                          { l: 'Gjendja', v: 'Solid' }
                        ].map((item, i) => (
                          <div key={i} className="flex justify-between items-center py-2 border-b border-slate-50 text-sm">
                            <span className="text-slate-500 font-medium">{item.l}</span>
                            <span className="text-slate-900 font-bold">{item.v}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-indigo-600 transition-colors group">
                      Më shumë detaje <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-12 text-center space-y-4">
                  <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-300">
                    <LayoutGrid size={32} />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900">Zgjidh një element</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Klikoni mbi tabelë për të parë vetitë kimike dhe fizike të elementit.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Stats / Legend */}
            <div className="bg-indigo-900 rounded-[2rem] p-8 text-white shadow-xl shadow-indigo-200">
              <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-6 opacity-60">Legjenda</h4>
              <div className="grid grid-cols-1 gap-3">
                {Object.entries(categoryLabels).slice(0, 5).map(([key, label]) => (
                  <div key={key} className="flex items-center gap-3 group cursor-help">
                    <div className={`w-3 h-3 rounded-full ${categoryColors[key]} border-none shadow-none`} />
                    <span className="text-[11px] font-bold opacity-80 group-hover:opacity-100 transition-opacity">{label}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </main>

      <style dangerouslySetInnerHTML={{ __html: `
        .grid-cols-18 { grid-template-columns: repeat(18, minmax(0, 1fr)); }
        @keyframes zoom-in-95 {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-in { animation: zoom-in-95 0.3s ease-out; }
      `}} />
    </div>
  );
}
