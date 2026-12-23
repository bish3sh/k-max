const categories = [
  { name: "Cleanse", detail: "A fresh start, without the fuss.", image: "photo-1556229010-6c3f2c9ca5f8" },
  { name: "Treat", detail: "A little care, where it counts.", image: "photo-1608248543803-ba4f8c70ae0b" },
  { name: "Moisturize", detail: "Comfort that stays with you.", image: "photo-1601049541289-9b1b7bbbfe19" },
];

export default function CategorySection() {
  return (
    <section className="px-6 py-20 sm:px-10 sm:py-28 lg:px-15">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
        <div>
          {/* <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-[#8C7764]">Build a rhythm that feels like yours</p> */}
          <h2 className="font-serif text-4xl tracking-[-0.03em] text-[#302a25] sm:text-5xl">Best Sellers</h2>
        </div>
        {/* <p className="max-w-xs text-sm leading-6 text-[#75685b]">Simple essentials for the moments that make up your day.</p> */}
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {categories.map((category, index) => (
          <a href="#featured" key={category.name} className="group block">
            <div className="aspect-[0.91] overflow-hidden bg-[#D9C6B0]">
              <div className="h-full w-full bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/${category.image}?auto=format&fit=crop&w=900&q=80')` }} role="img" aria-label={`${category.name} skincare`} />
            </div>
            <div className="flex items-start justify-between pt-4">
              <div>
                <h3 className="font-serif text-2xl text-[#302a25]">{category.name}</h3>
                <p className="mt-1 text-xs text-[#75685b]">{category.detail}</p></div>
              <span className="pt-1 text-xs tracking-widest text-[#8C7764]">0{index + 1}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
