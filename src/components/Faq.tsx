import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { Link } from "../router";
import { FAQ_ITEMS, type FaqItem } from "../data/faq";
import { SectionHeader } from "./ui/SectionHeader";

function FaqEntry({ item, open, onToggle }: { item: FaqItem; open: boolean; onToggle: () => void }) {
  const buttonId = `faq-q-${item.id}`;
  const panelId = `faq-a-${item.id}`;

  return (
    <li className="border-b border-[#D8D4C7]">
      <h3 className="font-sans text-base">
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="w-full min-h-14 flex items-center justify-between gap-6 py-5 text-left font-display font-black text-lg text-dhe-navy cursor-pointer"
        >
          <span>{item.question}</span>
          <span
            className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 ${
              open ? "bg-dhe-navy border-dhe-navy text-white rotate-45" : "border-[#B8B2A4] text-dhe-navy"
            }`}
            aria-hidden="true"
          >
            <Plus className="w-4 h-4" />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="pb-6 pr-12 text-base text-dhe-text-muted leading-relaxed">
              <p>{item.answer}</p>
              {item.link &&
                (item.link.external ? (
                  <a
                    href={item.link.href}
                    target={item.link.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 min-h-11 text-sm font-bold text-dhe-magenta-ink hover:text-dhe-navy"
                  >
                    {item.link.label}
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    to={item.link.href}
                    className="mt-3 inline-flex items-center gap-1.5 min-h-11 text-sm font-bold text-dhe-magenta-ink hover:text-dhe-navy"
                  >
                    {item.link.label}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

/** Acordeão acessível: <button aria-expanded> + região rotulada. */
export function Faq() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative bg-[#FAF9F6] border-t border-[#D8D4C7]/60 py-20 lg:py-24">
      <div className="dhe-container grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <SectionHeader
            id="faq-title"
            label="Dúvidas frequentes"
            title="Perguntas e respostas"
            description="O essencial sobre o Encontro, a próxima edição e como participar."
          />
        </div>
        <ul className="lg:col-span-8 border-t border-[#D8D4C7]">
          {FAQ_ITEMS.map((item) => (
            <FaqEntry
              key={item.id}
              item={item}
              open={openId === item.id}
              onToggle={() => setOpenId((current) => (current === item.id ? null : item.id))}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
