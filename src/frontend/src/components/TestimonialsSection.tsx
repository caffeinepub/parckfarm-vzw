import { motion } from "motion/react";
import type { Lang } from "../context/LanguageContext";
import { useLang } from "../context/LanguageContext";
import { useGetQuotes } from "../hooks/useQueries";

const fallbackQuotes: { text: Record<Lang, string>; author: string }[] = [
  {
    text: {
      nl: "De leerlingen leren nieuwe smaken kennen, proeven de natuur. Ze leren zich vuil maken en zoeken naar regenwormen, terwijl ze tijdens de eerste activiteit nog niet op het gras wilden zitten.",
      fr: "Les élèves découvrent de nouvelles saveurs, goûtent la nature. Ils apprennent à se salir et à chercher des vers de terre, alors qu'ils ne voulaient pas s'asseoir dans l'herbe lors de la première activité.",
      en: "The pupils discover new flavours, taste nature. They learn to get dirty and search for earthworms, while at the first activity they didn't want to sit on the grass.",
    },
    author: "Juf van Klavertje Vier, Brussel",
  },
  {
    text: {
      nl: "Ik merkte dat de kinderen veel beter leerden door de activiteiten bij jullie te doen dan in de klas. Het had voor hen veel meer zin om te voelen, ruiken en experimenteren.",
      fr: "J'ai remarqué que les enfants apprenaient bien mieux en faisant les activités chez vous qu'en classe. Cela avait beaucoup plus de sens pour eux de ressentir, sentir et expérimenter.",
      en: "I noticed that the children learned much better by doing the activities at your place than in the classroom. It made much more sense for them to feel, smell and experiment.",
    },
    author: "Juf van École Arc-en-Ciel, Molenbeek",
  },
  {
    text: {
      nl: "Een kleuter die in het begin erg bang was van elk diertje en aan de juf vastplakte, geniet nu volop van de natuur.",
      fr: "Un enfant qui avait très peur de chaque animal au début et se cramponnait à la maîtresse profite maintenant pleinement de la nature.",
      en: "A toddler who was very afraid of every creature at first and clung to the teacher now fully enjoys nature.",
    },
    author: "Juf van De Droomboom, Laken",
  },
  {
    text: {
      nl: "Ze vertelden me spontaan over compost tijdens de WO-les over afval. De kinderen zijn zich veel meer bewust van de natuur.",
      fr: "Ils m'ont parlé spontanément du compost pendant le cours de sciences sur les déchets. Les enfants sont bien plus conscients de la nature.",
      en: "They spontaneously told me about compost during the science lesson about waste. The children are much more aware of nature.",
    },
    author: "Leerkracht van Leidstar, Laken",
  },
];

export default function TestimonialsSection() {
  const { lang, t } = useLang();
  const { data: backendQuotes } = useGetQuotes();

  const quotes =
    backendQuotes && backendQuotes.length > 0
      ? backendQuotes.map((q) => ({ text: q.text, author: q.author }))
      : fallbackQuotes.map((q) => ({ text: q.text[lang], author: q.author }));

  return (
    <section
      id="ervaringen"
      className="py-24 bg-cream-dark relative overflow-hidden"
    >
      <div className="absolute -top-20 left-0 w-72 h-72 bg-primary/8 blob-shape blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-10 bg-primary" />
            <span className="text-primary text-sm font-bold uppercase tracking-widest">
              {t("testimonials.title")}
            </span>
            <div className="h-px w-10 bg-primary" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t("testimonials.title")}
          </h2>
          <p className="text-muted-foreground text-lg">
            {t("testimonials.subtitle")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quotes.map((quote, i) => (
            <motion.div
              key={`${quote.author}-${i}`}
              data-ocid={`testimonials.item.${i + 1}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i, duration: 0.6 }}
              className="bg-card rounded-3xl border border-border shadow-nature p-6 flex flex-col"
            >
              <div className="text-primary text-5xl font-serif leading-none mb-4 select-none">
                &#8220;
              </div>
              <p className="text-foreground leading-relaxed flex-grow mb-6 text-sm">
                {quote.text}
              </p>
              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-border" />
                <p className="text-xs font-semibold text-muted-foreground">
                  — {quote.author}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
