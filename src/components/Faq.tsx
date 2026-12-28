import { ChevronDown } from 'lucide-react';

// Questions repliables, sur deux colonnes en grand écran. Le texte complet des
// réponses reste dans le HTML (support des données FAQPage).
export default function Faq({
  items,
  niveau: Titre = 'h3',
}: {
  items: readonly { question: string; answer: string }[];
  niveau?: 'h3' | 'h4';
}) {
  return (
    <div className="not-prose grid lg:grid-cols-2 gap-3 items-start">
      {items.map((item) => (
        <details key={item.question} className="card-dark group px-5 open:border-[#c9a227]/40">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
            <Titre className="text-white font-medium">{item.question}</Titre>
            <ChevronDown
              size={20}
              aria-hidden="true"
              className="text-[#c9a227] shrink-0 mt-0.5 transition-transform group-open:rotate-180"
            />
          </summary>
          <p className="text-[#aaa] text-sm leading-relaxed pb-4">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
