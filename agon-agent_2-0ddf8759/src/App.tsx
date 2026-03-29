import { useState } from 'react';
import { Copy, Check, MessageCircle, Phone, ArrowRight, Link2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [link, setLink] = useState('');
  const [copied, setCopied] = useState(false);

  const generateLink = () => {
    // Clean phone number (remove non-digits, but keep + if they typed it, actually just remove + and non-digits)
    const cleanPhone = phone.replace(/\D/g, '');
    if (!cleanPhone) return;

    const encodedMessage = encodeURIComponent(message);
    const generated = `https://wa.me/${cleanPhone}${encodedMessage ? `?text=${encodedMessage}` : ''}`;
    setLink(generated);
    setCopied(false);
  };

  const copyToClipboard = async () => {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 flex flex-col items-center justify-center p-4 font-sans selection:bg-emerald-500/30">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-emerald-900/10 via-zinc-950 to-zinc-950 -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-500/10 text-emerald-400 mb-6 ring-1 ring-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.15)]">
            <MessageCircle className="w-7 h-7" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight mb-3">Generador de Enlaces de WhatsApp</h1>
          <p className="text-zinc-400 text-sm">Crea enlaces personalizados de WhatsApp para tus campañas de marketing al instante.</p>
        </div>

        <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 rounded-3xl p-6 shadow-2xl">
          <div className="space-y-5">
            {/* Phone Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300 ml-1">Número de WhatsApp</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-500 group-focus-within:text-emerald-500 transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="ej. 1234567890"
                  className="w-full bg-zinc-950/50 border border-zinc-800 rounded-2xl py-3.5 pl-12 pr-4 text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all"
                />
              </div>
              <p className="text-[11px] text-zinc-500 ml-1">Incluye el código de país sin el '+' (ej. 1 para EE. UU., 34 para España)</p>
            </div>

            {/* Message Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300 ml-1">Mensaje Predeterminado <span className="text-zinc-600 font-normal">(Opcional)</span></label>
              <div className="relative group">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="¡Hola! Estoy interesado en sus servicios..."
                  rows={3}
                  className="w-full bg-zinc-950/50 border border-zinc-800 rounded-2xl py-3.5 px-4 text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all resize-none"
                />
              </div>
            </div>

            {/* Generate Button */}
            <button
              onClick={generateLink}
              disabled={!phone.replace(/\D/g, '')}
              className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-zinc-800 disabled:text-zinc-500 disabled:cursor-not-allowed text-white font-medium py-3.5 px-4 rounded-2xl transition-all flex items-center justify-center gap-2 group shadow-[0_0_20px_rgba(16,185,129,0.2)] disabled:shadow-none"
            >
              Generar Enlace
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Result Box */}
          <AnimatePresence>
            {link && (
              <motion.div
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-6 border-t border-zinc-800/50">
                  <label className="text-sm font-medium text-zinc-300 ml-1 mb-2 flex items-center gap-2">
                    <Link2 className="w-4 h-4 text-emerald-500" />
                    Tu Enlace Generado
                  </label>
                  <div
                    onClick={copyToClipboard}
                    className="group relative flex items-center gap-3 bg-zinc-950/80 border border-zinc-800 hover:border-emerald-500/50 rounded-2xl p-3 cursor-pointer transition-all"
                  >
                    <div className="flex-1 truncate text-emerald-400 font-mono text-sm px-1">
                      {link}
                    </div>
                    <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-xl bg-zinc-900 group-hover:bg-emerald-500/10 text-zinc-400 group-hover:text-emerald-400 transition-colors">
                      {copied ? <Check className="w-5 h-5 text-emerald-500" /> : <Copy className="w-5 h-5" />}
                    </div>
                  </div>
                  <AnimatePresence>
                    {copied && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-emerald-500 text-xs text-center mt-3 font-medium"
                      >
                        ¡Copiado al portapapeles!
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

export default App;
