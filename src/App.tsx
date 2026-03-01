/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, Sparkles, Users, Share2, Briefcase, 
  Globe, Layout, Languages, ArrowRightLeft, 
  Lightbulb, History, Smile, MessageCircle, 
  ShieldAlert, UserPlus, Instagram, Mail, 
  Video, FileText, Calendar, Copy, Send, 
  CheckCircle, Info, Menu, X, ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { modules, Module, Tool } from './constants';
import { generateResponse } from './services/geminiService';

const IconMap: Record<string, React.ElementType> = {
  BookOpen, Sparkles, Users, Share2, Briefcase,
  Globe, Layout, Languages, ArrowRightLeft,
  Lightbulb, History, Smile, MessageCircle,
  ShieldAlert, UserPlus, Instagram, Mail,
  Video, FileText, Calendar
};

export default function App() {
  const [activeModule, setActiveModule] = useState<Module>(modules[0]);
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const [promptInput, setPromptInput] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [showEthics, setShowEthics] = useState(true);

  const handleToolSelect = (tool: Tool) => {
    setSelectedTool(tool);
    setPromptInput(tool.promptTemplate);
    setAiResponse('');
    setIsSidebarOpen(false);
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(promptInput);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const handleGenerate = async () => {
    if (!selectedTool) return;
    setIsLoading(true);
    try {
      const result = await generateResponse(promptInput, selectedTool.systemInstruction);
      setAiResponse(result || 'No se pudo generar una respuesta.');
    } catch (error) {
      setAiResponse('Error al conectar con la IA. Por favor, intenta de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="md:hidden bg-white border-b border-black/5 p-4 flex justify-between items-center sticky top-0 z-50">
        <h1 className="serif text-xl font-bold text-brand-olive">Liderazgo IA</h1>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-72 bg-white border-r border-black/5 transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 h-full flex flex-col">
          <div className="mb-8 hidden md:block">
            <h1 className="serif text-2xl font-bold text-brand-olive leading-tight">
              Liderazgo IA
              <span className="block text-sm font-sans font-normal text-brand-ink/60 mt-1 italic">El Copiloto del Pastor</span>
            </h1>
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto pr-2">
            <div className="pb-4 mb-4 border-b border-black/5">
              <button
                onClick={() => {
                  setShowEthics(true);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  showEthics
                    ? 'bg-brand-olive text-white shadow-md'
                    : 'text-brand-ink/70 hover:bg-brand-olive/10 hover:text-brand-olive'
                }`}
              >
                <ShieldCheck size={18} />
                <span>Ética y Espíritu Santo</span>
              </button>
            </div>

            {modules.map((mod) => {
              const Icon = IconMap[mod.icon];
              return (
                <button
                  key={mod.id}
                  onClick={() => {
                    setActiveModule(mod);
                    setShowEthics(false);
                    setIsSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    activeModule.id === mod.id && !showEthics
                      ? 'bg-brand-olive text-white shadow-md'
                      : 'text-brand-ink/70 hover:bg-brand-olive/10 hover:text-brand-olive'
                  }`}
                >
                  <Icon size={18} />
                  <span className="text-left">{mod.title.split(': ')[1]}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-auto pt-6 text-[10px] text-brand-ink/40 uppercase tracking-widest text-center">
            © 2026 Liderazgo IA
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-10 overflow-y-auto">
        <AnimatePresence mode="wait">
          {showEthics ? (
            <motion.div
              key="ethics"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-3xl mx-auto"
            >
              <div className="bg-white rounded-[32px] p-8 md:p-12 card-shadow">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 bg-brand-olive/10 rounded-full flex items-center justify-center text-brand-olive">
                    <ShieldCheck size={32} />
                  </div>
                  <h2 className="serif text-4xl font-bold">Uso Ético de la IA en la Iglesia</h2>
                </div>
                
                <div className="prose prose-brand max-w-none space-y-6 text-brand-ink/80 leading-relaxed">
                  <p className="text-xl serif italic text-brand-olive">
                    "La IA es una herramienta para las manos, pero el Espíritu Santo es el guía del corazón."
                  </p>
                  
                  <section>
                    <h3 className="font-bold text-brand-ink text-lg mb-2">1. La Primacía del Espíritu</h3>
                    <p>La IA puede organizar datos, pero no puede discernir la voluntad de Dios para tu congregación específica. Úsala para ahorrar tiempo administrativo y de investigación, pero nunca sustituyas tu tiempo de oración y comunión con Dios.</p>
                  </section>

                  <section>
                    <h3 className="font-bold text-brand-ink text-lg mb-2">2. Integridad y Veracidad</h3>
                    <p>La IA puede cometer errores o "alucinar". Siempre verifica las citas bíblicas, datos históricos y referencias que la IA proporcione. Tu credibilidad como líder depende de la verdad.</p>
                  </section>

                  <section>
                    <h3 className="font-bold text-brand-ink text-lg mb-2">3. Empatía Humana</h3>
                    <p>En la consejería, la IA puede darte una estructura, pero el consuelo real viene de la presencia humana y el amor fraternal. No permitas que la tecnología enfríe tu relación con las personas.</p>
                  </section>

                  <section>
                    <h3 className="font-bold text-brand-ink text-lg mb-2">4. Transparencia</h3>
                    <p>Sé honesto sobre el uso de estas herramientas. No hay nada de malo en usar tecnología para mejorar la excelencia del servicio a Dios, siempre que el mensaje siga siendo auténtico y ungido.</p>
                  </section>

                  <div className="pt-8">
                    <button
                      onClick={() => setShowEthics(false)}
                      className="w-full md:w-auto bg-brand-olive text-white px-10 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-brand-olive/90 transition-all shadow-lg shadow-brand-olive/20"
                    >
                      Aceptar y Comenzar <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={activeModule.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="mb-10">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-olive/60 mb-2 block">
                  {activeModule.title.split(': ')[0]}
                </span>
                <h2 className="serif text-4xl md:text-5xl font-bold">{activeModule.title.split(': ')[1]}</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeModule.tools.map((tool) => {
                  const ToolIcon = IconMap[tool.icon];
                  return (
                    <motion.button
                      key={tool.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleToolSelect(tool)}
                      className="bg-white p-6 rounded-3xl card-shadow text-left flex flex-col gap-4 group transition-all"
                    >
                      <div className="w-12 h-12 bg-brand-cream rounded-2xl flex items-center justify-center text-brand-olive group-hover:bg-brand-olive group-hover:text-white transition-colors">
                        <ToolIcon size={24} />
                      </div>
                      <div>
                        <h3 className="font-bold text-xl mb-2">{tool.title}</h3>
                        <p className="text-brand-ink/60 text-sm leading-relaxed">{tool.description}</p>
                      </div>
                      <div className="mt-auto flex items-center text-brand-olive text-xs font-bold uppercase tracking-wider">
                        Abrir Herramienta <ChevronRight size={14} className="ml-1" />
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Tool Modal / Drawer */}
      <AnimatePresence>
        {selectedTool && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTool(null)}
              className="absolute inset-0 bg-brand-ink/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-brand-cream rounded-[32px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-6 md:p-8 bg-white border-b border-black/5 flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-olive/10 rounded-2xl flex items-center justify-center text-brand-olive">
                    {React.createElement(IconMap[selectedTool.icon], { size: 24 })}
                  </div>
                  <div>
                    <h3 className="font-bold text-2xl">{selectedTool.title}</h3>
                    <p className="text-brand-ink/50 text-sm">{selectedTool.description}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedTool(null)}
                  className="p-2 hover:bg-brand-cream rounded-full transition-colors"
                >
                  <X />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">
                {/* Prompt Section */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold uppercase tracking-widest text-brand-ink/40 flex items-center gap-2">
                      <Info size={14} /> Ajusta tu Prompt
                    </label>
                    <button 
                      onClick={handleCopyPrompt}
                      className={`flex items-center gap-2 text-xs font-bold transition-colors ${copySuccess ? 'text-green-600' : 'text-brand-olive hover:text-brand-olive/80'}`}
                    >
                      {copySuccess ? <CheckCircle size={14} /> : <Copy size={14} />}
                      {copySuccess ? 'Copiado' : 'Copiar Prompt'}
                    </button>
                  </div>
                  <textarea
                    value={promptInput}
                    onChange={(e) => setPromptInput(e.target.value)}
                    className="w-full h-32 p-4 bg-white border border-black/5 rounded-2xl focus:ring-2 focus:ring-brand-olive/20 focus:border-brand-olive outline-none transition-all resize-none font-sans text-brand-ink"
                    placeholder="Escribe aquí los detalles..."
                  />
                  <button
                    onClick={handleGenerate}
                    disabled={isLoading || !promptInput.trim()}
                    className="w-full bg-brand-olive text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-brand-olive/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-brand-olive/20"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Generando con IA...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Generar Respuesta
                      </>
                    )}
                  </button>
                </div>

                {/* Response Section */}
                {aiResponse && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    <label className="text-xs font-bold uppercase tracking-widest text-brand-ink/40">Resultado de la IA</label>
                    <div className="p-6 bg-white border border-black/5 rounded-2xl prose prose-brand max-w-none text-brand-ink whitespace-pre-wrap">
                      {aiResponse}
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
