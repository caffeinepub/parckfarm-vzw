import type React from "react";
import { createContext, useContext, useState } from "react";

export type Lang = "nl" | "fr" | "en";

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Lang, string>> = {
  // Nav
  "nav.urgency": { nl: "Urgentie", fr: "Urgence", en: "Urgency" },
  "nav.aanpak": { nl: "Aanpak", fr: "Approche", en: "Approach" },
  "nav.ervaringen": { nl: "Ervaringen", fr: "Témoignages", en: "Experiences" },
  "nav.impact": { nl: "Impact Units", fr: "Impact Units", en: "Impact Units" },
  "nav.esg": { nl: "ESG Voordelen", fr: "Avantages ESG", en: "ESG Benefits" },
  "nav.packages": { nl: "Pakketten", fr: "Forfaits", en: "Packages" },
  "nav.contact": { nl: "Contact", fr: "Contact", en: "Contact" },

  // Hero
  "hero.title": {
    nl: "Steun de natuureducatie voor de Brusselse jeugd.",
    fr: "Soutenez l'éducation à la nature pour la jeunesse bruxelloise.",
    en: "Support nature education for Brussels youth.",
  },
  "hero.subtitle": {
    nl: "Al sinds 2019 brengen wij stadskinderen in verbinding met de natuur. Meer dan 1.000 kinderen en jongeren hebben we al mogen inspireren. We hebben een groot deel van onze financiering voor dit en komend schooljaar al rond, maar we zoeken nog vooruitstrevende Impact Partners om de laatste € 25.000 van ons jaarbudget te dichten. Want de natuur wacht niet!",
    fr: "Depuis 2019, nous connectons les enfants de la ville à la nature. Plus de 1.000 enfants et jeunes ont déjà été inspirés. Nous avons sécurisé une grande partie de notre financement, mais nous cherchons encore des Impact Partners pour combler les derniers € 25.000 de notre budget annuel. Car la nature n'attend pas !",
    en: "Since 2019, we connect city children with nature. Over 1,000 children inspired. We've secured most of our funding, but still seek forward-thinking Impact Partners to close the last €25,000 of our annual budget. Because nature won't wait!",
  },
  "hero.cta": {
    nl: "Bekijk Impact Pakketten",
    fr: "Voir les Forfaits Impact",
    en: "View Impact Packages",
  },

  // Urgency
  "urgency.title": {
    nl: "€ 25.000 om de natuur voor 1.000+ Brusselse kinderen te bewaren",
    fr: "€ 25.000 pour préserver la nature pour 1.000+ enfants bruxellois",
    en: "€25,000 to preserve nature for 1,000+ Brussels children",
  },
  "urgency.body": {
    nl: "Al meer dan 1.000 stadskinderen inspireerden we om de natuur te ontdekken. We zoeken Impact Partners om de laatste € 25.000 van ons jaarbudget te dichten — zodat we ook dit schooljaar elke klas kunnen ontvangen.",
    fr: "Nous avons déjà inspiré plus de 1.000 enfants à découvrir la nature. Nous cherchons des Impact Partners pour combler les derniers € 25.000 de notre budget annuel — pour accueillir chaque classe cette année scolaire.",
    en: "We've already inspired over 1,000 city children to discover nature. We're looking for Impact Partners to close the last €25,000 of our annual budget — so we can welcome every class this school year.",
  },
  "urgency.stat1.label": {
    nl: "nog nodig",
    fr: "encore nécessaires",
    en: "still needed",
  },
  "urgency.stat2.label": {
    nl: "kinderen geïnspireerd",
    fr: "enfants inspirés",
    en: "children inspired",
  },
  "urgency.stat3.label": {
    nl: "klassen per schooljaar",
    fr: "classes par année",
    en: "classes per year",
  },

  // Approach
  "approach.title": {
    nl: "Onze Aanpak",
    fr: "Notre Approche",
    en: "Our Approach",
  },
  "approach.body": {
    nl: "Elke klas komt 1 halve dag om de 2 weken naar ons toe om de natuur doorheen de seizoenen te ontdekken. Ze eigenen zich de natuurlijke omgeving terug toe door te experimenteren. We leren moestuinieren, koken met wilde planten, we worden nat in de regen en vuil in de modder, en we leren tellen met natuurlijke materialen. En als we soms geprikt worden door een lekkere, eetbare brandnetel... geen nood, dan is de weegbree altijd in de buurt om het gevoel te verzachten!",
    fr: "Chaque classe vient une demi-journée toutes les deux semaines pour découvrir la nature au fil des saisons. Ils se réapproprient l'environnement naturel en expérimentant. Nous apprenons à jardiner, cuisiner avec des plantes sauvages, nous nous mouillons sous la pluie et nous salirons dans la boue. Et si on se pique parfois par une ortie comestible... pas de souci, le plantain est toujours là pour adoucir la sensation !",
    en: "Every class comes for half a day every two weeks to discover nature through the seasons. They reclaim the natural environment through experimentation. We learn to garden, cook with wild plants, get wet in the rain and dirty in the mud. And if we sometimes get stung by a tasty, edible nettle... no worries, the plantain is always nearby to soothe the feeling!",
  },

  // Testimonials
  "testimonials.title": {
    nl: "Ervaringen uit de Klas",
    fr: "Témoignages de Classe",
    en: "Classroom Experiences",
  },
  "testimonials.subtitle": {
    nl: "Wat leerkrachten en begeleiders zeggen",
    fr: "Ce que disent les enseignants et accompagnateurs",
    en: "What teachers and supervisors say",
  },

  // Impact Units
  "impact.title": {
    nl: "Elke € 80 = één kind een heel schooljaar",
    fr: "Chaque € 80 = un enfant pour toute l'année scolaire",
    en: "Every €80 = one child for a whole school year",
  },
  "impact.subtitle": {
    nl: "Bedrijven kunnen inschrijven voor schooljaar '25-'26 of alvast voor '26-'27",
    fr: "Les entreprises peuvent s'inscrire pour l'année '25-'26 ou déjà pour '26-'27",
    en: "Companies can register for '25-'26 or already for '26-'27",
  },
  "impact.body": {
    nl: "Elke € 80 geeft één kind de kans om een heel schooljaar onze activiteiten te volgen. Kies uw pakket en ontvang een officieel certificaat als bewijs van uw steun — drukklaar, stempelbaar en deelbaar.",
    fr: "Chaque € 80 donne à un enfant la chance de suivre nos activités pendant toute l'année scolaire. Choisissez votre forfait et recevez un certificat officiel — imprimable, tamponnble et partageable.",
    en: "Every €80 gives one child the chance to follow our activities for a whole school year. Choose your package and receive an official certificate as proof of your support.",
  },
  "impact.step1.title": {
    nl: "Kies uw pakket",
    fr: "Choisissez votre forfait",
    en: "Choose your package",
  },
  "impact.step1.body": {
    nl: "Selecteer het aantal kinderen dat u wil ondersteunen voor schooljaar '25-'26 of '26-'27.",
    fr: "Sélectionnez le nombre d'enfants que vous souhaitez soutenir pour l'année '25-'26 ou '26-'27.",
    en: "Select the number of children you want to support for '25-'26 or '26-'27.",
  },
  "impact.step2.title": {
    nl: "Betaal via factuur",
    fr: "Payez par facture",
    en: "Pay by invoice",
  },
  "impact.step2.body": {
    nl: "Eenvoudige B2B betaling via factuur. Geen extra administratie.",
    fr: "Paiement B2B simple par facture. Sans administration supplémentaire.",
    en: "Simple B2B payment by invoice. No extra administration.",
  },
  "impact.step3.title": {
    nl: "Ontvang uw Certificaat",
    fr: "Recevez votre Certificat",
    en: "Receive your Certificate",
  },
  "impact.step3.body": {
    nl: "Uniek printbaar certificaat als officieel bewijs van uw steun.",
    fr: "Certificat imprimable unique comme preuve officielle de votre soutien.",
    en: "Unique printable certificate as official proof of your support.",
  },

  // ESG
  "esg.title": {
    nl: "Waarom kiezen voor Parckfarm?",
    fr: "Pourquoi choisir Parckfarm?",
    en: "Why choose Parckfarm?",
  },
  "esg.subtitle": {
    nl: "Drie concrete voordelen voor uw bedrijf",
    fr: "Trois avantages concrets pour votre entreprise",
    en: "Three concrete benefits for your company",
  },
  "esg.csrd.title": { nl: "CSRD-Proof", fr: "CSRD-Proof", en: "CSRD-Proof" },
  "esg.csrd.body": {
    nl: "Gebruik ons certificaat als bewijslast voor uw sociale en milieu-impact rapportage.",
    fr: "Utilisez notre certificat comme preuve pour votre reporting d'impact social et environnemental.",
    en: "Use our certificate as evidence for your social and environmental impact reporting.",
  },
  "esg.green.title": {
    nl: "Groene Innovatie",
    fr: "Innovation Verte",
    en: "Green Innovation",
  },
  "esg.green.body": {
    nl: "Uw sponsoring draagt bij aan groene stedelijke natuur-educatie. Ons digitaal certificaat heeft een minimale ecologische voetafdruk en is eenvoudig deelbaar als bewijs van uw engagement.",
    fr: "Votre parrainage contribue à l'éducation à la nature urbaine verte. Notre certificat numérique a une empreinte écologique minimale et est facilement partageable comme preuve de votre engagement.",
    en: "Your sponsorship contributes to green urban nature education. Our digital certificate has a minimal ecological footprint.",
  },
  "esg.local.title": {
    nl: "Lokale Marketing",
    fr: "Marketing Local",
    en: "Local Marketing",
  },
  "esg.local.body": {
    nl: "Toon uw klanten en werknemers dat u investeert in de Brusselse ketjes en hun leefomgeving.",
    fr: "Montrez à vos clients et collaborateurs que vous investissez dans les enfants bruxellois et leur environnement.",
    en: "Show your clients and employees that you invest in Brussels children and their environment.",
  },

  // Packages
  "packages.title": {
    nl: "Kies uw Impact Pakket",
    fr: "Choisissez votre Forfait Impact",
    en: "Choose your Impact Package",
  },
  "packages.subtitle": {
    nl: "Elk € 80 geeft één kind een heel schooljaar natuur. Kies uw pakket voor schooljaar '25-'26 of '26-'27.",
    fr: "Chaque € 80 offre à un enfant une année scolaire complète dans la nature. Choisissez votre forfait pour '25-'26 ou '26-'27.",
    en: "Every €80 gives one child a full school year in nature. Choose your package for '25-'26 or '26-'27.",
  },
  "packages.popular": {
    nl: "Meest gekozen",
    fr: "Plus populaire",
    en: "Most chosen",
  },
  "packages.bronze.name": {
    nl: "Pakket Brons",
    fr: "Forfait Bronze",
    en: "Bronze Package",
  },
  "packages.bronze.feat1": {
    nl: "10 kinderen gesteund",
    fr: "10 enfants soutenus",
    en: "10 children supported",
  },
  "packages.bronze.feat2": {
    nl: "Digitaal Impact Certificaat",
    fr: "Certificat d'Impact Digital",
    en: "Digital Impact Certificate",
  },
  "packages.bronze.feat3": {
    nl: "Vermelding op onze website",
    fr: "Mention sur notre site web",
    en: "Mention on our website",
  },
  "packages.bronze.feat4": {
    nl: "185 individuele natuur-ervaringen (10 kinderen × 18,5 sessies)",
    fr: "185 expériences nature individuelles (10 enfants × 18,5 séances)",
    en: "185 individual nature experiences (10 children × 18.5 sessions)",
  },
  "packages.silver.name": {
    nl: "Pakket Zilver",
    fr: "Forfait Argent",
    en: "Silver Package",
  },
  "packages.silver.feat1": {
    nl: "20 kinderen gesteund",
    fr: "20 enfants soutenus",
    en: "20 children supported",
  },
  "packages.silver.feat2": {
    nl: "Digitaal Impact Certificaat",
    fr: "Certificat d'Impact Digital",
    en: "Digital Impact Certificate",
  },
  "packages.silver.feat3": {
    nl: "Teambuilding opties",
    fr: "Options team-building",
    en: "Team-building options",
  },
  "packages.gold.name": {
    nl: "Pakket Goud",
    fr: "Forfait Or",
    en: "Gold Package",
  },
  "packages.gold.feat1": {
    nl: "50 kinderen gesteund (hele schoolgraad)",
    fr: "50 enfants soutenus (un cycle scolaire entier)",
    en: "50 children supported (whole school year)",
  },
  "packages.gold.feat2": {
    nl: "Digitaal Impact Certificaat",
    fr: "Certificat d'Impact Digital",
    en: "Digital Impact Certificate",
  },
  "packages.gold.feat3": {
    nl: "Exclusieve vermelding als hoofdpartner",
    fr: "Mention exclusive comme partenaire principal",
    en: "Exclusive mention as main partner",
  },
  "packages.cta": {
    nl: "Aanvraag indienen",
    fr: "Faire une demande",
    en: "Submit application",
  },
  "packages.cta.urgent": {
    nl: "Steun schooljaar '25-'26 (Beperkte units)",
    fr: "Soutenez l'année '25-'26 (Units limitées)",
    en: "Support school year '25-'26 (Limited units)",
  },
  "packages.cta.future": {
    nl: "Word Partner voor '26-'27 (Reserveer nu)",
    fr: "Devenez Partenaire pour '26-'27 (Réservez maintenant)",
    en: "Become Partner for '26-'27 (Reserve now)",
  },
  "packages.cta.invoice": {
    nl: "Vraag een sponsorfactuur aan",
    fr: "Demandez une facture de parrainage",
    en: "Request a sponsorship invoice",
  },

  // Local business
  "localbiz.title": {
    nl: "Ook als kleine ondernemer kunt u het verschil maken",
    fr: "Même en tant que petite entreprise, vous pouvez faire la différence",
    en: "Even as a small business you can make a difference",
  },
  "localbiz.body": {
    nl: "Ook als kleine lokale ondernemer of zelfstandige kunt u al een enorme impact maken! Vanaf € 80 steunt u al één kind voor een heel schooljaar. Omdat wij uw lokale betrokkenheid in de kijker zetten (via ons certificaat voor in uw zaak), ontvangt u van ons een officiële sponsorfactuur. Deze is voor uw onderneming 100% fiscaal inbrengbaar als publiciteitskost. Steun de jeugd in uw buurt en toon uw klanten dat u een hart heeft voor uw sociale omgeving en de Brusselse natuur!",
    fr: "Même en tant que petit entrepreneur local ou indépendant, vous pouvez déjà avoir un impact énorme ! À partir de € 80, vous soutenez déjà un enfant pour toute une année scolaire. Parce que nous mettons en valeur votre engagement local (via notre certificat pour votre commerce), vous recevez de notre part une facture de parrainage officielle. Celle-ci est 100% déductible fiscalement comme frais de publicité pour votre entreprise.",
    en: "Even as a small local entrepreneur or freelancer, you can already make an enormous impact! From €80 you already support one child for a whole school year. Because we highlight your local involvement (via our certificate for your shop), you receive an official sponsorship invoice from us. This is 100% tax-deductible as advertising costs for your business.",
  },
  "localbiz.cta": {
    nl: "Aanvraag indienen",
    fr: "Faire une demande",
    en: "Submit application",
  },

  // Certificate
  "cert.title": {
    nl: "Uw Certificaat van Impact",
    fr: "Votre Certificat d'Impact",
    en: "Your Certificate of Impact",
  },
  "cert.subtitle": {
    nl: "Officieel document — drukklaar & ondertekend",
    fr: "Document officiel — imprimable & signé",
    en: "Official document — print-ready & signed",
  },
  "cert.doc.title": {
    nl: "Certificaat van Lokale Impact & Biodiversiteit 2026",
    fr: "Certificat d'Impact Local & Biodiversité 2026",
    en: "Certificate of Local Impact & Biodiversity 2026",
  },
  "cert.desc": {
    nl: "Uw certificaat is een hoogwaardig drukklaar document dat u kunt afdrukken, stempelen en ondertekend opsturen als officieel bewijs van uw steun aan de Brusselse jeugd.",
    fr: "Votre certificat est un document haute qualité prêt à imprimer, que vous pouvez tamponner et signer comme preuve officielle de votre soutien à la jeunesse bruxelloise.",
    en: "Your certificate is a high-quality print-ready document that you can print, stamp and sign as official proof of your support for Brussels youth.",
  },
  "cert.print.label": {
    nl: "Drukklaar document",
    fr: "Document imprimable",
    en: "Print-ready document",
  },
  "cert.sign.label": {
    nl: "Ruimte voor stempel & handtekening",
    fr: "Espace pour cachet & signature",
    en: "Space for stamp & signature",
  },

  // Form
  "form.title": {
    nl: "Aanvraagformulier",
    fr: "Formulaire de demande",
    en: "Application Form",
  },
  "form.btw": { nl: "BTW-nummer", fr: "Numéro TVA", en: "VAT number" },
  "form.btw.placeholder": {
    nl: "BE0123456789",
    fr: "BE0123456789",
    en: "BE0123456789",
  },
  "form.contact": {
    nl: "Contactpersoon",
    fr: "Personne de contact",
    en: "Contact person",
  },
  "form.submit": {
    nl: "Verstuur aanvraag",
    fr: "Envoyer la demande",
    en: "Submit application",
  },
  "form.submitting": {
    nl: "Versturen...",
    fr: "Envoi en cours...",
    en: "Submitting...",
  },
  "form.success": {
    nl: "Bedankt! Wij nemen zo snel mogelijk contact met u op voor de factuur.",
    fr: "Merci! Nous vous contacterons dans les plus brefs délais pour la facture.",
    en: "Thank you! We will contact you as soon as possible for the invoice.",
  },
  "form.error": {
    nl: "Er is iets misgegaan. Probeer opnieuw.",
    fr: "Une erreur s'est produite. Réessayez.",
    en: "Something went wrong. Please try again.",
  },

  // Contact
  "contact.title": {
    nl: "Start uw Partnerschap",
    fr: "Démarrez votre Partenariat",
    en: "Start your Partnership",
  },
  "contact.subtitle": {
    nl: "Neem direct contact op met ons team",
    fr: "Contactez directement notre équipe",
    en: "Contact our team directly",
  },
  "contact.name": { nl: "Naam", fr: "Nom", en: "Name" },
  "contact.company": { nl: "Bedrijf", fr: "Entreprise", en: "Company" },
  "contact.email": { nl: "E-mail", fr: "E-mail", en: "E-mail" },
  "contact.phone": { nl: "Telefoon", fr: "Téléphone", en: "Phone" },
  "contact.package": { nl: "Pakket", fr: "Forfait", en: "Package" },
  "contact.package.bronze": {
    nl: "Brons — €800",
    fr: "Bronze — 800€",
    en: "Bronze — €800",
  },
  "contact.package.silver": {
    nl: "Zilver — €1.600",
    fr: "Argent — 1.600€",
    en: "Silver — €1,600",
  },
  "contact.package.gold": {
    nl: "Goud — €4.000",
    fr: "Or — 4.000€",
    en: "Gold — €4,000",
  },
  "contact.package.placeholder": {
    nl: "Selecteer pakket",
    fr: "Sélectionner forfait",
    en: "Select package",
  },
  "contact.email.cta": {
    nl: "Neem contact op voor uw Unit",
    fr: "Contactez-nous pour votre Unit",
    en: "Contact us for your Unit",
  },
  "contact.invoice.cta": {
    nl: "Koop direct via factuur",
    fr: "Achetez directement sur facture",
    en: "Buy directly via invoice",
  },

  // Footer
  "footer.legal": {
    nl: "vzw Parckfarm — Maatschappelijk zetel",
    fr: "asbl Parckfarm — Siège social",
    en: "vzw Parckfarm — Registered office",
  },
  "footer.address": {
    nl: "Emile Bockstaellaan 160, 1020 Laeken",
    fr: "Boulevard Bockstael 160, 1020 Laeken",
    en: "Emile Bockstaellaan 160, 1020 Laeken",
  },
  "footer.built": {
    nl: "Gebouwd met liefde voor de natuur",
    fr: "Construit avec amour pour la nature",
    en: "Built with love for nature",
  },

  // Impact in Cijfers
  "cijfers.title": {
    nl: "Uw Impact in Cijfers",
    fr: "Votre Impact en Chiffres",
    en: "Your Impact in Numbers",
  },
  "cijfers.subtitle": {
    nl: "Waarom € 80 per kind een wereld van verschil maakt.",
    fr: "Pourquoi € 80 par enfant fait une différence énorme.",
    en: "Why €80 per child makes a world of difference.",
  },
  "cijfers.body": {
    nl: "Bij Parckfarm VZW geloven we niet in eenmalige uitstapjes. Echte verbinding met de natuur vraagt om continuïteit. Daarom komt elke klas een heel schooljaar lang bij ons over de vloer.",
    fr: "Chez Parckfarm ASBL, nous ne croyons pas aux sorties uniques. Une vraie connexion avec la nature demande de la continuité. C'est pourquoi chaque classe vient chez nous tout au long de l'année scolaire.",
    en: "At Parckfarm VZW, we don't believe in one-off outings. Real connection with nature requires continuity. That's why every class comes to us throughout the whole school year.",
  },
  "cijfers.stat1": {
    nl: "37 School-dinsdagen per jaar: Wij volgen het ritme van de seizoenen.",
    fr: "37 mardis scolaires par an : Nous suivons le rythme des saisons.",
    en: "37 school days per year: We follow the rhythm of the seasons.",
  },
  "cijfers.stat2": {
    nl: "18 tot 19 Sessies per kind: Elke leerling komt om de twee weken een volledige halve dag naar onze buitenlocatie.",
    fr: "18 à 19 séances par enfant : Chaque élève vient toutes les deux semaines pour une demi-journée complète.",
    en: "18 to 19 sessions per child: Each pupil comes every two weeks for a full half-day at our outdoor location.",
  },
  "cijfers.stat3": {
    nl: "Slechts € 4,30 per sessie: Voor de prijs van een kop koffie in Brussel krijgt een kind professionele begeleiding.",
    fr: "Seulement € 4,30 par séance : Pour le prix d'un café à Bruxelles, un enfant reçoit un encadrement professionnel.",
    en: "Only €4.30 per session: For the price of a coffee in Brussels, a child gets professional guidance.",
  },
  "cijfers.promise": {
    nl: "Onze Belofte: Voor € 80 verzekert u één Brussels kind van een volledig jaar vol ontdekkingen, van de eerste knopjes in de lente tot het composteren in de herfst. Uw steun is direct, lokaal en tastbaar.",
    fr: "Notre Promesse : Pour € 80, vous assurez à un enfant bruxellois une année complète de découvertes, des premiers bourgeons au printemps au compostage en automne.",
    en: "Our Promise: For €80 you guarantee one Brussels child a full year of discoveries, from the first buds in spring to composting in autumn. Your support is direct, local and tangible.",
  },
  "cijfers.coffee": {
    nl: "De prijs van één koffie = Eén ochtend in de natuur voor een kind.",
    fr: "Le prix d'un café = Une matinée dans la nature pour un enfant.",
    en: "The price of one coffee = One morning in nature for a child.",
  },

  // Continuity
  "continuity.title": {
    nl: "Continuïteit = Impact",
    fr: "Continuité = Impact",
    en: "Continuity = Impact",
  },
  "continuity.body": {
    nl: "Bij ons is natuur geen eenmalig uitstapje, maar een vast onderdeel van het schooljaar.",
    fr: "Chez nous, la nature n'est pas une sortie ponctuelle, mais une partie intégrante de l'année scolaire.",
    en: "With us, nature is not a one-off outing, but a fixed part of the school year.",
  },
  "continuity.freq": {
    nl: "Hoe vaak komt een kind? Elke klas komt om de twee weken een volledige halve dag naar onze groene oase. Dat zijn gemiddeld 18 tot 19 sessies per jaar. Hierdoor zien de kinderen de natuur veranderen: van de eerste knoppen aan de bomen in maart tot het 'laten rotten' van afval in de composthoop in de herfst.",
    fr: "À quelle fréquence vient un enfant ? Chaque classe vient toutes les deux semaines pour une demi-journée complète. C'est en moyenne 18 à 19 séances par an. Les enfants voient ainsi la nature se transformer : des premiers bourgeons en mars au compostage en automne.",
    en: "How often does a child come? Every class comes every two weeks for a full half-day at our green oasis. That's an average of 18 to 19 sessions per year. The children see nature change: from the first buds on the trees in March to composting in autumn.",
  },
  "continuity.point1.title": {
    nl: "Zintuiglijk leren",
    fr: "Apprentissage sensoriel",
    en: "Sensory learning",
  },
  "continuity.point1.body": {
    nl: "Kinderen die eerst niet op het gras durfden te zitten, zoeken nu zelf naar kriebelbeestjes en proeven wilde planten.",
    fr: "Les enfants qui n'osaient pas s'asseoir dans l'herbe cherchent maintenant eux-mêmes des insectes et goûtent des plantes sauvages.",
    en: "Children who first didn't dare to sit on the grass now search for bugs themselves and taste wild plants.",
  },
  "continuity.point2.title": {
    nl: "Betrokkenheid",
    fr: "Engagement",
    en: "Engagement",
  },
  "continuity.point2.body": {
    nl: "Leerkrachten melden dat de betrokkenheid buiten veel groter is dan in de klas. Het leren heeft 'zin' omdat ze het kunnen aanraken.",
    fr: "Les enseignants rapportent que l'engagement dehors est bien plus grand qu'en classe. L'apprentissage a du 'sens' parce qu'ils peuvent le toucher.",
    en: "Teachers report that engagement outdoors is much greater than in the classroom. Learning 'makes sense' because they can touch it.",
  },
  "continuity.point3.title": {
    nl: "Kennis die blijft plakken",
    fr: "Des connaissances durables",
    en: "Knowledge that sticks",
  },
  "continuity.point3.body": {
    nl: "Kinderen vertellen weken later in de klas spontaan over wat ze bij ons hebben geleerd over biodiversiteit en milieuzorg.",
    fr: "Les enfants parlent spontanément en classe des semaines plus tard de ce qu'ils ont appris chez nous sur la biodiversité.",
    en: "Children spontaneously talk weeks later in class about what they learned from us about biodiversity and environmental care.",
  },

  // Voortgang
  "voortgang.title": {
    nl: "Onze Voortgang voor Schooljaar 25-26",
    fr: "Notre Progression pour l'Année Scolaire 25-26",
    en: "Our Progress for School Year 25-26",
  },
  "voortgang.body": {
    nl: "Ons totaal jaarbudget bedraagt € 50.000. Geweldig nieuws: € 25.000 (50%) is al gedekt door structurele partners en vroege fondsen! We zoeken nu nog Impact Partners voor de resterende € 25.000 om al onze ~11 Brusselse klassen (elk ~18 sessies per jaar) binnenboord te houden.",
    fr: "Notre budget annuel total est de € 50.000. Excellente nouvelle : € 25.000 (50%) est déjà couvert par nos partenaires structurels ! Nous cherchons encore des Impact Partners pour les € 25.000 restants afin de garder nos ~11 classes bruxelloises (chacune ~18 séances par an).",
    en: "Our total annual budget is €50,000. Great news: €25,000 (50%) is already covered by structural partners and early funds! We are still looking for Impact Partners for the remaining €25,000 to keep all our ~11 Brussels classes (~18 sessions each per year) on board.",
  },
  "voortgang.cta1": {
    nl: "Claim een volledige Unit - € 800",
    fr: "Réservez une Unit complète - € 800",
    en: "Claim a full Unit - €800",
  },
  "voortgang.cta2": {
    nl: "Sponsor als lokale ondernemer - Vanaf € 80",
    fr: "Sponsorisez en tant qu'entrepreneur local - À partir de € 80",
    en: "Sponsor as local entrepreneur - From €80",
  },

  // Impact Paspoort
  "paspoort.title": {
    nl: "Uw Impact-Paspoort",
    fr: "Votre Passeport d'Impact",
    en: "Your Impact Passport",
  },
  "paspoort.subtitle": {
    nl: "Elke Impact Unit heeft een digitaal paspoort op de blockchain.",
    fr: "Chaque Impact Unit dispose d'un passeport numérique sur la blockchain.",
    en: "Every Impact Unit has a digital passport on the blockchain.",
  },
  "paspoort.body": {
    nl: "Dit paspoort dient als geverifieerd bewijs voor auditoren en duurzaamheidsverslagen. Het bevat alle relevante gegevens van uw sponsoring, vastgelegd op een onveranderlijke blockchain.",
    fr: "Ce passeport sert de preuve vérifiée pour les auditeurs et les rapports de durabilité. Il contient toutes les données pertinentes de votre parrainage.",
    en: "This passport serves as verified proof for auditors and sustainability reports. It contains all relevant data of your sponsorship, recorded on an immutable blockchain.",
  },
  "paspoort.col.field": { nl: "Veld", fr: "Champ", en: "Field" },
  "paspoort.col.value": { nl: "Waarde", fr: "Valeur", en: "Value" },
  "paspoort.row1.field": {
    nl: "Unieke Token ID",
    fr: "ID Token Unique",
    en: "Unique Token ID",
  },
  "paspoort.row1.value": {
    nl: "PF-2025-XXXX (uniek per sponsor)",
    fr: "PF-2025-XXXX (unique par sponsor)",
    en: "PF-2025-XXXX (unique per sponsor)",
  },
  "paspoort.row2.field": {
    nl: "Naam Sponsor",
    fr: "Nom du Sponsor",
    en: "Sponsor Name",
  },
  "paspoort.row2.value": {
    nl: "Naam van uw bedrijf",
    fr: "Nom de votre entreprise",
    en: "Your company name",
  },
  "paspoort.row3.field": {
    nl: "Aantal gesteunde kinderen",
    fr: "Nombre d'enfants soutenus",
    en: "Number of children supported",
  },
  "paspoort.row3.value": {
    nl: "10 per unit (Brons) / 20 (Zilver) / 50 (Goud)",
    fr: "10 par unit (Bronze) / 20 (Argent) / 50 (Or)",
    en: "10 per unit (Bronze) / 20 (Silver) / 50 (Gold)",
  },
  "paspoort.row4.field": {
    nl: "Specifieke leerdoelen",
    fr: "Objectifs d'apprentissage spécifiques",
    en: "Specific learning goals",
  },
  "paspoort.row4.value": {
    nl: "Moestuinieren, biodiversiteit, koken met wilde planten, seizoensbewustzijn",
    fr: "Jardinage, biodiversité, cuisine sauvage, conscience des saisons",
    en: "Vegetable gardening, biodiversity, wild plant cooking, seasonal awareness",
  },
  "paspoort.row5.field": { nl: "Doel", fr: "Objectif", en: "Purpose" },
  "paspoort.row5.value": {
    nl: "Geverifieerd bewijs voor auditoren en duurzaamheidsverslagen",
    fr: "Preuve vérifiée pour auditeurs et rapports de durabilité",
    en: "Verified proof for auditors and sustainability reports",
  },

  // FAQ
  "faq.title": {
    nl: "Veelgestelde Vragen",
    fr: "Questions Fréquentes",
    en: "Frequently Asked Questions",
  },
  "faq.q1": {
    nl: "Hoe vaak gaan de kinderen naar buiten?",
    fr: "À quelle fréquence les enfants vont-ils dehors ?",
    en: "How often do the children go outside?",
  },
  "faq.a1": {
    nl: "Duurzaamheid zit in herhaling. De klassen bezoeken ons om de twee weken gedurende het hele schooljaar (september t/m juni). In totaal zijn dat zo'n 18 tot 19 halve dagen per kind, ongeacht het weer!",
    fr: "La durabilité réside dans la répétition. Les classes nous rendent visite toutes les deux semaines tout au long de l'année scolaire (septembre à juin). Au total, cela représente environ 18 à 19 demi-journées par enfant, quel que soit le temps !",
    en: "Sustainability lies in repetition. Classes visit us every two weeks throughout the entire school year (September through June). In total, that's about 18 to 19 half-days per child, regardless of the weather!",
  },
  "faq.q2": {
    nl: "Ik ben een kleine zelfstandige, kan ik ook meehelpen?",
    fr: "Je suis un petit indépendant, puis-je aussi aider ?",
    en: "I'm a small self-employed person, can I also help?",
  },
  "faq.a2": {
    nl: "Absoluut! Juist de lokale verankering in Brussel is onze kracht. Al vanaf € 80 (steun voor 1 kind) wordt u vermeld als lokale partner. U ontvangt een officiële sponsorfactuur die u volledig kunt inbrengen in uw boekhouding, en natuurlijk het certificaat om trots in uw zaak op te hangen. Samen vullen we de resterende 50% van de balk!",
    fr: "Absolument ! C'est justement l'ancrage local à Bruxelles qui est notre force. Dès € 80 (soutien pour 1 enfant), vous êtes mentionné comme partenaire local. Vous recevez une facture de parrainage officielle que vous pouvez intégralement inscrire dans votre comptabilité.",
    en: "Absolutely! Local roots in Brussels are our strength. From just €80 (support for 1 child) you are listed as a local partner. You receive an official sponsorship invoice that you can fully enter in your bookkeeping, and of course the certificate to proudly hang in your shop.",
  },

  // Certificate overlay (multilingual mockup)
  "cert.manual.note": {
    nl: "Handmatig te stempelen & ondertekenen",
    fr: "À tamponner & signer manuellement",
    en: "To be stamped & signed manually",
  },
  "cert.overlay.title": {
    nl: "CERTIFICAAT VAN LOKALE IMPACT",
    fr: "CERTIFICAT D'IMPACT LOCAL",
    en: "CERTIFICATE OF LOCAL IMPACT",
  },
  "cert.overlay.org": {
    nl: "Parckfarm VZW – Brussel",
    fr: "Parckfarm ASBL – Bruxelles",
    en: "Parckfarm VZW – Brussels",
  },
  "cert.overlay.confirm": {
    nl: "Hierbij wordt bevestigd dat",
    fr: "Nous confirmons par la présente que",
    en: "This confirms that",
  },
  "cert.overlay.company": {
    nl: "Uw Bedrijfsnaam NV",
    fr: "Nom de votre Entreprise SA",
    en: "Your Company Name Ltd",
  },
  "cert.overlay.partner": {
    nl: "een officiële Impact Partner is voor het schooljaar 2025-2026",
    fr: "est un Partenaire d'Impact officiel pour l'année scolaire 2025-2026",
    en: "is an official Impact Partner for the school year 2025-2026",
  },
  "cert.overlay.unit": {
    nl: "Impact Unit Zilver — 20 kinderen",
    fr: "Impact Unit Argent — 20 enfants",
    en: "Impact Unit Silver — 20 children",
  },
  "cert.overlay.signature": {
    nl: "Handtekening",
    fr: "Signature",
    en: "Signature",
  },
  "cert.overlay.stamp": {
    nl: "Stempel / Cachet",
    fr: "Cachet / Tampon",
    en: "Stamp / Seal",
  },

  // Impact per child (French fix)
  "impact.per.child": {
    nl: "/kind",
    fr: "par enfant",
    en: "per child",
  },

  // Voortgang updated labels
  "voortgang.label": {
    nl: "Voortgang",
    fr: "Progression",
    en: "Progress",
  },
  "voortgang.percent": {
    nl: "50% gedekt",
    fr: "50% couvert",
    en: "50% covered",
  },
  "voortgang.total": {
    nl: "€ 50.000 (Totaal Budget)",
    fr: "€ 50.000 (Budget Total)",
    en: "€50,000 (Total Budget)",
  },
  "voortgang.remaining": {
    nl: "nog nodig van bezoekers",
    fr: "encore nécessaires via les visiteurs",
    en: "still needed from visitors",
  },
};

const LanguageContext = createContext<LanguageContextType>({
  lang: "nl",
  setLang: () => {},
  t: (key: string) => key,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("nl");

  const t = (key: string): string => {
    return translations[key]?.[lang] ?? key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}
