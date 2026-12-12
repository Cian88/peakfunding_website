/** Données structurées (schema.org, JSON-LD) et faits de référence sur le cabinet.
    Une seule source pour ce que les moteurs classiques et les assistants IA lisent :
    identité, immatriculation, adresse, services, FAQ, articles. Tout ici reprend
    des faits déjà publiés sur le site (mentions légales, pages d'expertise). */
import type { Lang } from '../i18n';
import { localiser } from '../i18n';
import type { QR } from '../data/textes';
import type { Expertise } from '../data/expertises';
import { equipe } from '../data/site';
import { peakPitch, PEAK_PITCH_OUVERT, PRIX_PITCH } from '../data/peak-pitch';
import { exchangeFirstConsultation, PRIX_EXCHANGE } from '../data/peak-exchange';
import { checkoutURL, ebook, EBOOK_AUTHOR, EBOOK_PRICE } from '../data/ebook';
/** EBOOK_PUBLICATION = « Novembre 2026 » (src/data/ebook.ts). */
const EBOOK_DATE_ISO = '2026-11';
import { stancerServiceURL } from './services-checkout.mjs';

export const SITE = 'https://peakfunding.eu';
const ID_ORGANISATION = `${SITE}/#organisation`;
const ID_SITE = `${SITE}/#site`;
/** Entité unique du dirigeant : fondateur, auteur du livre, intervenant PEAK EXCHANGE. */
const ID_DIRIGEANT = `${SITE}/#valentin-boura-defranoux`;

export const cabinet = {
  nom: 'PEAK FUNDING',
  orias: '24002546',
  siren: '987 461 787',
  ape: '6619B',
  adresse: { rue: '99 avenue Achille Peretti', codePostal: '92200', ville: 'Neuilly-sur-Seine', pays: 'FR' },
  fondateur: 'Valentin Boura--Defranoux',
  /** Profils officiels (sameAs) : permettent aux moteurs et assistants de recouper l'identité. */
  profils: [
    'https://www.linkedin.com/company/peak-funding/',
    'https://annuaire-entreprises.data.gouv.fr/entreprise/987461787',
    'https://www.societe.com/societe/peak-funding-987461787.html',
  ],
  profilsPersonnes: { 'Valentin Boura--Defranoux': ['https://www.linkedin.com/in/valentinbd/'] } as Record<string, string[]>,
  logo: `${SITE}/img/logo-peak-funding.png`,
  image: `${SITE}/img/hero-1600.webp`,
};

const descriptions: Record<Lang, string> = {
  fr: 'Cabinet de courtage indépendant en financement (IOBSP) et en assurance emprunteur, immatriculé à l’ORIAS sous le n° 24002546 et supervisé par l’ACPR. Crédit immobilier (résidence principale, investissement locatif, SCI, non-résidents), financement professionnel (reprise d’entreprise, LBO, trésorerie, crédit-bail), lignes pour marchands de biens et promoteurs, délégation d’assurance emprunteur (loi Lemoine). Plus de trente banques partenaires, intervention dans toute la France. Le premier échange sur le financement se fait avec PEAK EXCHANGE à 299 € TTC et comprend une note de conseil personnalisée.',
  en: 'Independent financing broker (IOBSP) and borrower-insurance intermediary registered with ORIAS under no. 24002546 and supervised by the ACPR. Mortgages (primary residence, buy-to-let, SCI, non-residents), business financing (buyouts, LBO, working capital, leasing), credit lines for property traders and developers, borrower-insurance delegation (Lemoine law). More than thirty partner banks, coverage across France. The first financing consultation is through PEAK EXCHANGE for €299 including VAT, with a personalised advice note.',
};

const domaines: Record<Lang, string[]> = {
  fr: ['Courtage en crédit immobilier', 'Financement professionnel', 'Reprise d’entreprise et LBO', 'Crédit marchand de biens', 'Financement de promotion immobilière', 'Assurance emprunteur', 'Délégation d’assurance emprunteur', 'Loi Lemoine', 'Changement d’assurance de prêt immobilier', 'Équivalence des garanties (FSI)', 'Questionnaire de santé et droit à l’oubli', 'Convention AERAS et risque aggravé de santé', 'Assurance emprunteur des seniors', 'Assurance emprunteur des professions et sports à risque', 'Quotité d’assurance emprunteur', 'Financement des non-résidents et expatriés', 'SCI et montage patrimonial'],
  en: ['Mortgage brokerage', 'Business financing', 'Business buyouts and LBO', 'Property-trader credit lines', 'Real-estate development financing', 'Borrower insurance', 'Borrower-insurance delegation', 'Lemoine law', 'Switching mortgage insurance in France', 'Equivalence of cover (FSI)', 'Health questionnaire and right to be forgotten', 'AERAS convention and aggravated health risk', 'Borrower insurance for seniors', 'Borrower insurance for high-risk jobs and sports', 'Borrower-insurance coverage split (quotité)', 'Financing for non-residents and expatriates', 'SCI and wealth structuring'],
};

/** Étude d'assurance emprunteur : gratuite et sans engagement, comme l'indiquent la page PEAK INSURE et les guides. */
const etudeAssurance: Record<Lang, { nom: string; description: string }> = {
  fr: { nom: 'Étude comparative de l’assurance emprunteur', description: 'Analyse du contrat actuel et de la FSI de la banque, mise en concurrence de plusieurs assureurs à garanties au moins équivalentes, chiffrage de l’économie sur la durée restante. Gratuite et sans engagement.' },
  en: { nom: 'Borrower-insurance comparison review', description: 'Analysis of the current policy and the bank’s FSI, comparison of several insurers with at least equivalent cover, and the saving quantified over the remaining term. Free and without commitment.' },
};

/** Services affichés dans le catalogue de l'organisation (une entrée par pôle). */
const catalogue: Record<Lang, { slug: Expertise['slug']; nom: string; description: string }[]> = {
  fr: [
    { slug: 'estate', nom: 'Courtage en crédit immobilier', description: 'Résidence principale, investissement locatif, SCI, démembrement, primo-accédants, non-résidents et expatriés : montage, négociation auprès de plus de trente banques et suivi jusqu’au déblocage des fonds.' },
    { slug: 'pro', nom: 'Financement professionnel et reprise d’entreprise', description: 'Création, reprise (LBO/OBO), trésorerie, crédit-bail immobilier et mobilier, structuration dette / fonds propres pour dirigeants, repreneurs et professions libérales.' },
    { slug: 'pim', nom: 'Financement des professionnels de l’immobilier', description: 'Lignes de crédit marchand de biens, financement de programmes de promotion, structuration holding / SPV, refinancement de stock pour marchands de biens, promoteurs et foncières.' },
    { slug: 'insure', nom: 'Délégation d’assurance emprunteur', description: 'Comparaison multi-assureurs à garanties équivalentes, changement d’assurance de prêt à tout moment (loi Lemoine), profils spécifiques, gestion des formalités de substitution auprès de la banque.' },
  ],
  en: [
    { slug: 'estate', nom: 'Mortgage brokerage', description: 'Primary residence, buy-to-let, SCI, dismemberment, first-time buyers, non-residents and expatriates: structuring, negotiation with more than thirty banks and support until the funds are released.' },
    { slug: 'pro', nom: 'Business financing and buyouts', description: 'Start-ups, buyouts (LBO/OBO), working capital, property and equipment leasing, debt / equity structuring for executives, acquirers and liberal professions.' },
    { slug: 'pim', nom: 'Financing for real-estate professionals', description: 'Property-trader credit lines, development-programme financing, holding / SPV structuring, stock refinancing for traders, developers and property companies.' },
    { slug: 'insure', nom: 'Borrower-insurance delegation', description: 'Multi-insurer comparison with equivalent cover, switching loan insurance at any time (Lemoine law), specific profiles, handling of the substitution formalities with the bank.' },
  ],
};

export const catalogueServices = (lang: Lang) => catalogue[lang];

/* Même forme que les canoniques et le plan du site : barre oblique finale. */
const url = (chemin: string, lang: Lang) => { const p = localiser(chemin, lang); return new URL(p.endsWith('/') ? p : `${p}/`, SITE).href; };
const langue = (lang: Lang) => (lang === 'fr' ? 'fr-FR' : 'en-GB');

/** Fiche du cabinet : présente sur toutes les pages, référencée par @id ailleurs. */
export function organisation(lang: Lang) {
  return {
    '@type': ['FinancialService', 'Organization'],
    '@id': ID_ORGANISATION,
    name: cabinet.nom,
    legalName: cabinet.nom,
    url: `${SITE}/`,
    logo: { '@type': 'ImageObject', url: cabinet.logo },
    image: cabinet.image,
    description: descriptions[lang],
    sameAs: cabinet.profils,
    address: { '@type': 'PostalAddress', streetAddress: cabinet.adresse.rue, postalCode: cabinet.adresse.codePostal, addressLocality: cabinet.adresse.ville, addressCountry: cabinet.adresse.pays },
    areaServed: { '@type': 'Country', name: 'France' },
    availableLanguage: ['fr', 'en'],
    identifier: [
      { '@type': 'PropertyValue', propertyID: 'ORIAS', value: cabinet.orias },
      { '@type': 'PropertyValue', propertyID: 'SIREN', value: cabinet.siren.replace(/\s/g, '') },
      { '@type': 'PropertyValue', propertyID: 'APE', value: cabinet.ape },
    ],
    founder: dirigeant(lang),
    employee: equipe.membres.map((m) => {
      const nom = m.nom.replace('–', '-');
      if (nom === cabinet.fondateur) return { '@id': ID_DIRIGEANT };
      return { '@type': 'Person', name: nom, jobTitle: m.role === 'Dirigeant' ? (lang === 'fr' ? 'Dirigeant' : 'Managing Partner') : (lang === 'fr' ? 'Courtier mandataire' : 'Associate broker'), ...(cabinet.profilsPersonnes[nom] ? { sameAs: cabinet.profilsPersonnes[nom] } : {}) };
    }),
    knowsAbout: domaines[lang],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: lang === 'fr' ? 'Expertises PEAK FUNDING' : 'PEAK FUNDING services',
      itemListElement: [
        ...catalogue[lang].map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', '@id': `${url(`/expertises/${s.slug}`, lang)}#service`, name: s.nom, description: s.description, url: url(`/expertises/${s.slug}`, lang) } })),
        ...(PEAK_PITCH_OUVERT ? [offreCatalogue('/peak-pitch', lang, PRIX_PITCH, '#service', 'Service', 'PEAK PITCH')] : []),
        ...(stancerServiceURL(import.meta.env, 'exchange') ? [offreCatalogue('/peak-exchange', lang, PRIX_EXCHANGE, '#service', 'Service', 'PEAK EXCHANGE')] : []),
        ...(checkoutURL(lang) ? [offreCatalogue('/livre', lang, EBOOK_PRICE, '#livre', 'Book', ebook(lang).title)] : []),
      ],
    },
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', url: `${SITE}${localiser('/contact/', lang)}`, availableLanguage: ['fr', 'en'], areaServed: 'FR' },
  };
}

export function siteWeb(lang: Lang) {
  return { '@type': 'WebSite', '@id': ID_SITE, url: `${SITE}/`, name: cabinet.nom, inLanguage: langue(lang), publisher: { '@id': ID_ORGANISATION } };
}

export function pageWeb(opts: { url: string; titre: string; description: string; lang: Lang; type?: string; image?: string; publie?: string }) {
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': opts.url,
    url: opts.url,
    name: opts.titre,
    description: opts.description,
    inLanguage: langue(opts.lang),
    isPartOf: { '@id': ID_SITE },
    about: { '@id': ID_ORGANISATION },
    ...(opts.image ? { primaryImageOfPage: { '@type': 'ImageObject', url: opts.image } } : {}),
    ...(opts.publie ? { datePublished: opts.publie } : {}),
  };
}

export function filAriane(items: { nom: string; url: string }[]) {
  return { '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.nom, item: it.url })) };
}

export function faqPage(questions: QR[]) {
  return { '@type': 'FAQPage', mainEntity: questions.map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.r } })) };
}

/** Fiche de service d'une page d'expertise, reliée au catalogue de l'organisation. */
export function service(e: Expertise, lang: Lang) {
  const fiche = catalogue[lang].find((s) => s.slug === e.slug)!;
  const page = url(`/expertises/${e.slug}`, lang);
  return {
    '@type': 'Service',
    '@id': `${page}#service`,
    name: fiche.nom,
    alternateName: e.nom,
    serviceType: fiche.nom,
    description: e.intro,
    url: page,
    provider: { '@id': ID_ORGANISATION },
    areaServed: { '@type': 'Country', name: 'France' },
    availableLanguage: ['fr', 'en'],
    ...(e.pourQui ? { audience: e.pourQui.cibles.map((c) => ({ '@type': 'Audience', audienceType: c.titre })) } : {}),
    hasOfferCatalog: { '@type': 'OfferCatalog', name: fiche.nom, itemListElement: e.concretement.points.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: p.titre, description: p.texte } })) },
    ...(e.slug === 'insure' ? { offers: { '@type': 'Offer', name: etudeAssurance[lang].nom, description: etudeAssurance[lang].description, price: '0', priceCurrency: 'EUR', url: page, seller: { '@id': ID_ORGANISATION } } } : {}),
  };
}

/** TVA telle qu'affichée sur chaque page : PEAK PITCH TTC (20 %, depuis le 12 décembre 2026),
    PEAK EXCHANGE TTC (20 %), livre TTC (5,5 %). */
const TVA_INCLUSE: Record<string, boolean | undefined> = { '/peak-pitch': true, '/peak-exchange': true, '/livre': true };

function offreEnLigne(page: string, prix: number, item: string, chemin?: string) {
  const tva = chemin ? TVA_INCLUSE[chemin] : undefined;
  return {
    '@type': 'Offer', '@id': `${page}#offre`, url: page,
    price: prix.toFixed(2), priceCurrency: 'EUR', availability: 'https://schema.org/InStock',
    ...(tva !== undefined ? { priceSpecification: { '@type': 'UnitPriceSpecification', price: prix.toFixed(2), priceCurrency: 'EUR', valueAddedTaxIncluded: tva } } : {}),
    seller: { '@id': ID_ORGANISATION }, itemOffered: { '@id': item },
  };
}

/** Offre complète dans le catalogue du cabinet : nom, adresse et prix lisibles depuis n'importe quelle page. */
function offreCatalogue(chemin: string, lang: Lang, prix: number, suffixe: string, type: string, nom: string) {
  const page = url(chemin, lang);
  const offre = offreEnLigne(page, prix, `${page}${suffixe}`, chemin);
  return { ...offre, name: nom, itemOffered: { '@type': type, '@id': `${page}${suffixe}`, name: nom, url: page } };
}

/** Le dirigeant, une seule entité référencée partout. */
function dirigeant(lang: Lang) {
  return { '@type': 'Person', '@id': ID_DIRIGEANT, name: cabinet.fondateur, jobTitle: lang === 'fr' ? 'Président' : 'President', worksFor: { '@id': ID_ORGANISATION }, sameAs: cabinet.profilsPersonnes[cabinet.fondateur] };
}

export function offrePeakPitch(lang: Lang) {
  const texte = peakPitch(lang);
  const page = url('/peak-pitch', lang), id = `${page}#service`;
  return {
    '@type': 'Service', '@id': id, url: page, mainEntityOfPage: { '@id': page },
    name: 'PEAK PITCH', serviceType: texte.service.nom, description: texte.intro,
    provider: { '@id': ID_ORGANISATION }, areaServed: { '@type': 'Country', name: 'France' },
    availableChannel: { '@type': 'ServiceChannel', serviceUrl: page, availableLanguage: 'fr' },
    audience: texte.pourQui.map((profil) => ({ '@type': 'Audience', audienceType: profil.titre })),
    offers: { ...offreEnLigne(page, PRIX_PITCH, id, '/peak-pitch'), description: texte.service.offre },
  };
}

export function offrePeakExchange(lang: Lang) {
  const page = url('/peak-exchange', lang), id = `${page}#service`;
  return {
    '@type': 'Service', '@id': id, url: page, mainEntityOfPage: { '@id': page },
    name: 'PEAK EXCHANGE', serviceType: lang === 'fr' ? 'Analyse personnalisée d’un dossier de financement' : 'Personalised financing consultation',
    description: exchangeFirstConsultation[lang], provider: { '@id': ID_ORGANISATION },
    areaServed: { '@type': 'Country', name: 'France' }, offers: offreEnLigne(page, PRIX_EXCHANGE, id, '/peak-exchange'),
  };
}

export function offreLivre(lang: Lang) {
  const livre = ebook(lang), page = url('/livre', lang), id = `${page}#livre`;
  return {
    '@type': 'Book', '@id': id, url: page, mainEntityOfPage: { '@id': page },
    name: livre.title, alternativeHeadline: livre.subtitle, description: livre.introduction,
    inLanguage: lang, bookFormat: 'https://schema.org/EBook', encodingFormat: 'application/pdf',
    numberOfPages: livre.pages, author: EBOOK_AUTHOR === cabinet.fondateur ? dirigeant(lang) : { '@type': 'Person', name: EBOOK_AUTHOR },
    datePublished: EBOOK_DATE_ISO,
    publisher: { '@id': ID_ORGANISATION }, image: `${SITE}/img/ebook/couverture-${lang}.webp`,
    ...(checkoutURL(lang) ? { offers: offreEnLigne(page, EBOOK_PRICE, id, '/livre') } : {}),
  };
}

export function article(opts: { url: string; titre: string; description: string; auteur: string; publie: string; image: string; largeur: number; hauteur: number; categorie: string; lang: Lang }) {
  const auteur = equipe.membres.find((m) => m.nom.replace('–', '-') === opts.auteur.replace('–', '-'));
  return {
    '@type': 'Article',
    '@id': `${opts.url}#article`,
    mainEntityOfPage: opts.url,
    headline: opts.titre,
    description: opts.description,
    image: { '@type': 'ImageObject', url: opts.image, width: opts.largeur, height: opts.hauteur },
    datePublished: opts.publie,
    dateModified: opts.publie,
    inLanguage: langue(opts.lang),
    articleSection: opts.categorie,
    author: opts.auteur.replace('–', '-') === cabinet.fondateur ? dirigeant(opts.lang) : { '@type': 'Person', name: opts.auteur, ...(auteur ? { jobTitle: auteur.role === 'Dirigeant' ? (opts.lang === 'fr' ? 'Dirigeant' : 'Managing Partner') : (opts.lang === 'fr' ? 'Courtier mandataire' : 'Associate broker'), worksFor: { '@id': ID_ORGANISATION } } : {}), ...(cabinet.profilsPersonnes[opts.auteur.replace('–', '-')] ? { sameAs: cabinet.profilsPersonnes[opts.auteur.replace('–', '-')] } : {}) },
    publisher: { '@id': ID_ORGANISATION },
  };
}

export function listeArticles(opts: { url: string; nom: string; articles: { url: string; titre: string }[] }) {
  return { '@type': 'ItemList', '@id': `${opts.url}#liste`, name: opts.nom, itemListElement: opts.articles.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: a.url, name: a.titre })) };
}

/** Graphe unique par page ; `<` échappé pour qu'aucun texte ne referme la balise script. */
export function serialiser(graphe: object[]) {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graphe }).replace(/</g, '\\u003c');
}
