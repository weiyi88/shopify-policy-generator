import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/app/components/SiteHeader';
import SiteFooter from '@/app/components/SiteFooter';

export const runtime = 'edge';

const PAGE_URL = 'https://shopifypolicy.com/fr/generateur-politique-expedition';

export const metadata: Metadata = {
  title: "Générateur de politique d'expédition gratuit — modèle à copier",
  description:
    "Générateur gratuit de politique d'expédition : délais de traitement, transporteurs, frais de port, zones desservies, douane et droit de rétractation de 14 jours. Sans inscription.",
  keywords:
    "générateur politique d'expédition, modèle politique d'expédition, politique de livraison ecommerce, politique d'expédition Shopify, délais de livraison mentions légales, droit de rétractation 14 jours",
  alternates: {
    canonical: '/fr/generateur-politique-expedition',
    languages: {
      fr: '/fr/generateur-politique-expedition',
      en: '/shipping-policy-generator',
    },
  },
  openGraph: {
    title: "Générateur de politique d'expédition gratuit — modèle à copier",
    description:
      "Renseignez vos délais, vos transporteurs et vos tarifs : obtenez une politique d'expédition prête à publier pour votre boutique en ligne. Gratuit, sans compte.",
    url: PAGE_URL,
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
};

const FAQ = [
  {
    q: "Une politique d'expédition est-elle obligatoire en France ?",
    a: "Oui dès que vous vendez à distance. Les conditions de livraison font partie des informations précontractuelles que le vendeur doit communiquer avant la commande, au même titre que le prix et les conditions de rétractation. Une page dédiée reste la façon la plus claire de s'en acquitter.",
  },
  {
    q: "Quels délais dois-je annoncer ?",
    a: "Annoncez le délai de traitement (préparation de la commande) séparément du délai d'acheminement du transporteur. C'est le total des deux que le client perçoit, et c'est ce total qui doit rester réaliste : une promesse trop optimiste génère plus de réclamations qu'un délai honnête et légèrement plus long.",
  },
  {
    q: "Faut-il mentionner le droit de rétractation sur cette page ?",
    a: "Il doit être rappelé, mais il ne remplace pas les conditions de vente. Pour une vente à distance, le consommateur dispose en principe de quatorze jours à compter de la réception pour se rétracter, sauf exceptions prévues par la loi. Renvoyez vers votre page de retour pour la procédure complète.",
  },
  {
    q: "La politique générée est-elle en français ?",
    a: "L'outil produit un texte en anglais : c'est la version de référence, à conserver telle quelle si vous vendez aussi à l'international. Si votre boutique est uniquement francophone, traduisez le résultat avant publication — la structure, les sections et les clauses restent identiques.",
  },
];

export default function PolitiqueExpeditionFrPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />

      <main className="flex-grow pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-sm font-semibold text-secondary mb-2">Modèle gratuit · sans inscription</p>
          <h1 className="text-3xl md:text-4xl font-black text-primary mb-4 tracking-tight">
            Générateur de politique d&apos;expédition
          </h1>
          <p className="text-lg text-text-muted mb-8 leading-relaxed">
            Renseignez vos délais de préparation, vos transporteurs et vos tarifs : le générateur
            assemble une politique d&apos;expédition complète, prête à coller dans votre boutique.
            Tout est calculé dans votre navigateur, aucune donnée de boutique n&apos;est envoyée sur
            un serveur, aucun compte n&apos;est nécessaire.
          </p>

          <p className="mb-10">
            <Link
              href="/shipping-policy-generator"
              className="inline-block bg-secondary text-white font-semibold px-6 py-3 rounded-lg no-underline"
            >
              Ouvrir le générateur →
            </Link>
          </p>

          <h2 className="text-2xl font-bold text-primary mt-10 mb-3">
            À quoi sert une politique d&apos;expédition ?
          </h2>
          <p className="mb-4">
            Elle répond aux questions que se pose un acheteur <em>avant</em> de payer : combien de
            temps avant l&apos;expédition, qui livre, combien coûte le port, livre-t-on dans mon
            pays, que se passe-t-il aux douanes. Une boutique qui n&apos;y répond pas voit son panier
            abandonné au dernier écran — non par mauvaise volonté, mais par manque d&apos;information.
          </p>
          <p className="mb-4">
            C&apos;est aussi un document de service : en cas de litige, il fixe ce que vous vous êtes
            engagé à faire. Mieux vaut une page précise et un peu austère qu&apos;une formule vague
            comme « expédition rapide », qui ne protège personne.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-10 mb-3">
            Ce que doit contenir une politique d&apos;expédition
          </h2>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>
              <strong>Délai de traitement</strong> séparé du délai d&apos;acheminement, avec les
              jours ouvrés et ce qui se passe un week-end ou un jour férié.
            </li>
            <li>
              <strong>Transporteurs et niveaux de service</strong> — standard, express, point relais
              — avec les délais annoncés pour chacun.
            </li>
            <li>
              <strong>Frais de port</strong> : montant, seuil de franco de port, et ce qui est facturé
              en plus (emballage, assurance, supplément poids).
            </li>
            <li>
              <strong>Zones desservies et restrictions</strong> : pays couverts, produits qui ne
              peuvent pas être expédiés dans certaines destinations.
            </li>
            <li>
              <strong>Douane et taxes à l&apos;importation</strong> : qui les paie, à quel moment, et
              que se passe-t-il si le colis est refusé.
            </li>
            <li>
              <strong>Suivi et colis perdus</strong> : quand le numéro de suivi est communiqué, sous
              quel délai vous ouvrez une enquête, quand un remplacement est proposé.
            </li>
            <li>
              <strong>Droit de rétractation</strong> : un rappel et un renvoi vers votre page de
              retours, puisque les deux sujets sont liés dans l&apos;esprit de l&apos;acheteur.
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-primary mt-10 mb-3">
            Comment générer votre page en trois étapes
          </h2>
          <ol className="list-decimal pl-6 mb-4 space-y-2">
            <li>
              Ouvrez le <Link href="/shipping-policy-generator">générateur de politique
              d&apos;expédition</Link> et indiquez le nom de votre boutique, votre pays
              d&apos;expédition et votre juridiction.
            </li>
            <li>
              Renseignez vos délais de traitement, vos transporteurs, vos tarifs et vos zones
              desservies. Ajoutez une ligne sur les envois hors Union européenne si vous en faites.
            </li>
            <li>
              Générez : le texte complet s&apos;affiche à côté du formulaire. Copiez-le en HTML ou en
              texte brut, ou téléchargez-le en PDF, puis publiez-le sur <code>/pages/shipping-policy</code>{' '}
              (Shopify) ou sur l&apos;équivalent de votre plateforme.
            </li>
          </ol>

          <h2 className="text-2xl font-bold text-primary mt-10 mb-3">
            Points de vigilance en France et dans l&apos;Union européenne
          </h2>
          <p className="mb-4">
            Pour une vente à distance à un consommateur, le droit de rétractation est en principe de
            quatorze jours à compter de la réception du bien, avec quelques exceptions légales
            (produits sur mesure, scellés ouverts, denrées périssables). Ce délai et les modalités de
            retour doivent être communiqués clairement ; la politique d&apos;expédition n&apos;est pas
            l&apos;endroit où l&apos;expliquer en détail, mais elle doit y renvoyer. Les mentions
            précontractuelles — prix, frais de livraison, délais — relèvent du même bloc
            d&apos;obligations.
          </p>
          <p className="mb-4">
            Deux pièges fréquents : annoncer des délais irréalistes pendant les périodes de forte
            activité, et laisser un paragraphe « douane » qui contredit vos conditions générales. Une
            politique d&apos;expédition n&apos;est pas un document décoratif : ce qui y est écrit doit
            correspondre à ce que fait réellement votre logistique.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-10 mb-3">Questions fréquentes</h2>
          <dl className="space-y-5 mb-10">
            {FAQ.map((item) => (
              <div key={item.q}>
                <dt className="font-semibold text-primary mb-1">{item.q}</dt>
                <dd className="text-text-muted leading-relaxed">{item.a}</dd>
              </div>
            ))}
          </dl>

          <p className="mb-8">
            <Link
              href="/shipping-policy-generator"
              className="inline-block bg-secondary text-white font-semibold px-6 py-3 rounded-lg no-underline"
            >
              Générer ma politique d&apos;expédition →
            </Link>
          </p>

          <p className="text-sm text-text-muted">
            Autres modèles gratuits :{' '}
            <Link href="/privacy-policy-generator">politique de confidentialité</Link>,{' '}
            <Link href="/">générateur de politiques ecommerce</Link>.
          </p>
        </div>
      </main>

      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </div>
  );
}