import { motion } from "motion/react";
import { useState, FormEvent } from "react";

export function Schedule() {
  const [formData, setFormData] = useState({
    data: "",
    horario: "",
    local: "",
    programa: "Jantar 🍝",
    observacoes: ""
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    const text = `Oi, Carlos (amor da minha vida)! ❤️\n\nAceitei sair com você!\n\nSegue nossa combinação:\n\n📅 Data: ${formData.data}\n🕒 Horário: ${formData.horario}\n📍 Local: ${formData.local}\n🍔 Programa:\n${formData.programa}\n\n💌 Observações:\n${formData.observacoes || "Nenhuma observação especial 💕"}\n\nMal posso esperar pelo nosso encontro! ❤️`;

    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/5537999594205?text=${encoded}`, "_blank");
  };

  const inputClass = "w-full bg-white/5 border border-white/20 rounded-[10px] p-[10px] text-white placeholder-white/50 focus:outline-none focus:border-[#FFC0CB] transition-colors font-['Poppins'] text-[0.9rem]";
  const labelClass = "block text-white/80 font-['Poppins'] text-[0.85rem] uppercase tracking-[1px] mb-[5px]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative z-10 w-full max-w-[600px] p-4"
    >
      <div className="bg-white/10 backdrop-blur-md border border-white/20 p-10 rounded-[24px] shadow-[0_25px_50px_rgba(0,0,0,0.3)] w-full text-left">
        <h2 className="font-['Great_Vibes'] text-[2.5rem] text-white font-normal mb-1 text-center drop-shadow-[2px_2px_4px_rgba(0,0,0,0.2)]">Perfeito ❤️</h2>
        <p className="text-white/90 text-center font-['Poppins'] text-[1.1rem] font-light mb-[1.5rem]">Agora só falta marcar nosso encontro.</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-[15px]">
          <div className="grid grid-cols-2 gap-[15px]">
            <div className="flex flex-col gap-[5px]">
              <label className={labelClass}>📅 Data</label>
              <input type="date" required value={formData.data} onChange={e => setFormData({...formData, data: e.target.value})} className={inputClass} />
            </div>

            <div className="flex flex-col gap-[5px]">
              <label className={labelClass}>🕒 Horário</label>
              <input type="time" required value={formData.horario} onChange={e => setFormData({...formData, horario: e.target.value})} className={inputClass} />
            </div>
          </div>

          <div className="flex flex-col gap-[5px]">
            <label className={labelClass}>📍 Local</label>
            <input type="text" required placeholder="Onde vamos nos encontrar?" value={formData.local} onChange={e => setFormData({...formData, local: e.target.value})} className={inputClass} />
          </div>

          <div className="flex flex-col gap-[5px]">
            <label className={labelClass}>🍔 O que vamos fazer?</label>
            <select required value={formData.programa} onChange={e => setFormData({...formData, programa: e.target.value})} className={`${inputClass} appearance-none cursor-pointer`}>
              <option className="bg-[#6F1024] text-white" value="Jantar 🍝">Jantar 🍝</option>
              <option className="bg-[#6F1024] text-white" value="Hambúrguer 🍔">Hambúrguer 🍔</option>
              <option className="bg-[#6F1024] text-white" value="Pizza 🍕">Pizza 🍕</option>
              <option className="bg-[#6F1024] text-white" value="Cinema 🎬">Cinema 🎬</option>
              <option className="bg-[#6F1024] text-white" value="Sorvete 🍨">Sorvete 🍨</option>
              <option className="bg-[#6F1024] text-white" value="Passear 🌙">Passear 🌙</option>
              <option className="bg-[#6F1024] text-white" value="Surpresa ❤️">Surpresa ❤️</option>
            </select>
          </div>

          <div className="flex flex-col gap-[5px]">
            <label className={labelClass}>💌 Observações (Opcional)</label>
            <textarea rows={2} placeholder="Algum detalhe especial?" value={formData.observacoes} onChange={e => setFormData({...formData, observacoes: e.target.value})} className={`${inputClass} resize-none h-[60px]`}></textarea>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full py-[12px] mt-[10px] bg-white text-[#5B0A1A] rounded-[50px] font-['Poppins'] font-semibold text-[1.1rem] shadow-[0_4px_15px_rgba(0,0,0,0.2)] transition-all hover:shadow-[0_6px_20px_rgba(255,255,255,0.3)] cursor-pointer flex justify-center items-center gap-2"
          >
            Marcar nosso encontro ❤️
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
}
