export default function ProofStrip() {
  return (
    <section id="about" className="grid grid-cols-2 gap-y-7 bg-[#BFAC95] px-6 py-9 text-center sm:grid-cols-4 sm:px-10">
      {[["01", "Thoughtful ingredients"], ["02", "Made for real skin"], ["03", "Gentle by nature"], ["04", "Less, but better"]].map(([number, label]) => (
        <div key={number} className="flex items-center justify-center gap-3"><span className="font-serif text-xl text-[#8C7764]">{number}</span><span className="text-[9px] uppercase tracking-[0.13em] text-background sm:text-[10px]">{label}</span></div>
      ))}
    </section>
  );
}
