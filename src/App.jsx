import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ShieldCheck,
  Scan,
  FileSpreadsheet,
  Clock,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  Smartphone,
  Tablet,
  ScanBarcode,
  Monitor,
  MapPinned,
  Users,
  Eraser,
  ListChecks,
} from 'lucide-react'
import FaqSection from './FaqSection.jsx'

const devices = [
  { icon: Smartphone, label: 'Smartphone' },
  { icon: Tablet, label: 'Tablette' },
  { icon: ScanBarcode, label: 'Douchette' },
  { icon: Monitor, label: 'PC' },
]

const features = [
  {
    icon: Scan,
    iconWrap: 'bg-teal-100 text-teal-700',
    title: 'Scan des produits et annulation',
    description:
      'Enregistrez les contrôles en scannant les boîtes à la chaîne, à la caméra ou à la douchette. Une erreur de saisie ? Annulez immédiatement le dernier scan.',
  },
  {
    icon: Clock,
    iconWrap: 'bg-amber-100 text-amber-700',
    title: 'Contrôle des péremptions par mois et par zone',
    description:
      'La vue de contrôle filtre les produits par mois d’échéance et par zone. Vous savez quoi vérifier et quelles zones restent à traiter.',
  },
  {
    icon: MapPinned,
    iconWrap: 'bg-blue-100 text-blue-700',
    title: 'Gestion des zones de stockage',
    description:
      'Structurez votre officine en zones (comptoir, réserve, frigos, tiroirs) pour répartir les contrôles et suivre l’avancement zone par zone.',
  },
  {
    icon: FileSpreadsheet,
    iconWrap: 'bg-indigo-100 text-indigo-700',
    title: 'Import CSV des zones',
    description:
      'Importez l’organisation des zones de stockage de votre pharmacie via un fichier CSV, plutôt que de tout ressaisir manuellement.',
  },
  {
    icon: Users,
    iconWrap: 'bg-emerald-100 text-emerald-700',
    title: 'Travail en équipe',
    description:
      'Créez des comptes collaborateurs, définissez des rôles et assignez des zones. Titulaire, adjoints et préparateurs contrôlent sans se marcher dessus.',
  },
  {
    icon: Eraser,
    iconWrap: 'bg-rose-100 text-rose-700',
    title: 'Nettoyage automatique des données obsolètes',
    description:
      'Les scans dont la date de péremption est dépassée depuis plus de trois mois sont purgés automatiquement, pour garder un historique utile sans encombrer la base.',
  },
]

const steps = [
  {
    number: '1',
    title: 'Créez votre compte officine',
    description:
      'Inscrivez votre pharmacie et démarrez l’essai gratuit de 7 jours. Configurez ensuite vos zones de stockage, manuellement ou par import CSV.',
  },
  {
    number: '2',
    title: 'Scannez zone par zone',
    description:
      'Sélectionnez la zone active, puis scannez les produits. Chaque contrôle est tracé ; le dernier scan peut être annulé en cas d’erreur.',
  },
  {
    number: '3',
    title: 'Contrôlez les échéances',
    description:
      'Dans la vue de contrôle, choisissez le mois à traiter, parcourez les zones et marquez les produits vérifiés. Exportez une liste PDF si besoin.',
  },
  {
    number: '4',
    title: 'Impliquez l’équipe',
    description:
      'Ajoutez vos collaborateurs, répartissez les zones et suivez l’avancement collectif sans revenir aux listings papier.',
  },
]

const blogLinks = [
  {
    to: '/blog/controle-peremptions-pharmacie',
    title: 'Comment organiser le contrôle des péremptions en pharmacie',
    description: 'Méthode concrète pour planifier le suivi des dates en officine.',
  },
  {
    to: '/blog/scan-stock-vs-listing-papier',
    title: 'Scan de stock vs listing papier',
    description: 'Comparer les deux approches pour le suivi des dates de péremption.',
  },
  {
    to: '/blog/reduire-pertes-medicaments-perimes',
    title: 'Réduire les pertes liées aux médicaments périmés',
    description: 'Bonnes pratiques pour protéger la marge et sécuriser le stock.',
  },
  {
    to: '/blog/recherche-perimes-pharmacie-temps-perdu',
    title: 'La recherche des périmés : du temps perdu ?',
    description: 'Pourquoi le contrôle manuel consomme autant de temps officinal.',
  },
]

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased">
      {/* 1. HEADER / NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="/" className="flex items-center" aria-label="Expiry — Accueil">
            <img
              src="/EXPIRY%20LOGO%20final.png"
              alt="Expiry.fr — Logiciel de gestion des péremptions en pharmacie"
              className="h-9 w-auto"
              width="154"
              height="36"
              decoding="async"
            />
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Navigation principale">
            <a href="#probleme" className="text-sm font-medium text-slate-600 hover:text-teal-700">
              Le problème
            </a>
            <a href="#fonctionnalites" className="text-sm font-medium text-slate-600 hover:text-teal-700">
              Fonctionnalités
            </a>
            <a href="#fonctionnement" className="text-sm font-medium text-slate-600 hover:text-teal-700">
              Fonctionnement
            </a>
            <a href="#tarifs" className="text-sm font-medium text-slate-600 hover:text-teal-700">
              Tarifs
            </a>
            <a href="#faq" className="text-sm font-medium text-slate-600 hover:text-teal-700">
              FAQ
            </a>
            <Link to="/blog" className="text-sm font-medium text-slate-600 hover:text-teal-700">
              Blog
            </Link>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="https://app.expiry.fr/login"
              className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Connexion
            </a>
            <a
              href="https://app.expiry.fr/register"
              className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-teal-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
            >
              Essai gratuit 7 jours
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {mobileMenuOpen ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div id="mobile-menu" className="border-b border-slate-200 bg-white px-4 pb-6 pt-2 md:hidden">
            <nav className="flex flex-col gap-4" aria-label="Navigation mobile">
              <a
                href="#probleme"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-700"
              >
                Le problème
              </a>
              <a
                href="#fonctionnalites"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-700"
              >
                Fonctionnalités
              </a>
              <a
                href="#fonctionnement"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-700"
              >
                Fonctionnement
              </a>
              <a
                href="#tarifs"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-700"
              >
                Tarifs
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-700"
              >
                FAQ
              </a>
              <Link
                to="/blog"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-700"
              >
                Blog
              </Link>
              <hr className="border-slate-200" />
              <a href="https://app.expiry.fr/login" className="text-center font-semibold text-slate-700">
                Connexion
              </a>
              <a
                href="https://app.expiry.fr/register"
                className="flex items-center justify-center gap-2 rounded-lg bg-teal-600 py-2.5 text-center font-semibold text-white shadow-sm"
              >
                Essai gratuit 7 jours
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* 2. HERO */}
        <section className="relative overflow-hidden bg-white pb-16 pt-12 sm:pb-24 sm:pt-20" aria-labelledby="hero-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50/70 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-teal-800">
                <span className="flex size-2 rounded-full bg-teal-600" aria-hidden="true"></span>
                Solution dédiée aux pharmacies d&apos;officine
              </p>

              <h1
                id="hero-heading"
                className="mt-6 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight"
              >
                Gestion des péremptions en pharmacie.{' '}
                <br className="hidden sm:block" />
                <span className="text-teal-600">Zéro oubli, un contrôle de stock fluide.</span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed">
                Remplacez les listings papier par un suivi clair des dates de péremption : scan des
                produits, organisation par zones et contrôle partagé avec toute l&apos;équipe
                officinale.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  href="https://app.expiry.fr/register"
                  className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-teal-600/25 hover:bg-teal-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-600 transition"
                >
                  Démarrer l&apos;essai gratuit de 7 jours
                  <ArrowRight className="size-5" aria-hidden="true" />
                </a>
                <a
                  href="#fonctionnement"
                  className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-slate-700 hover:bg-slate-50 transition"
                >
                  Voir comment fonctionne Expiry
                </a>
              </div>

              <p className="mt-4 text-xs sm:text-sm text-slate-500">
                Sans carte bancaire • Configuration rapide • Annulation en 1 clic
              </p>
            </div>
          </div>
        </section>

        {/* 3. SECTION A — PROBLÈME */}
        <section id="probleme" className="py-16 sm:py-24 bg-slate-100/70" aria-labelledby="probleme-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <h2
                id="probleme-heading"
                className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-center"
              >
                Le contrôle des péremptions : un enjeu quotidien pour votre pharmacie
              </h2>
              <p className="mt-4 text-center text-slate-600">
                En officine, le suivi des dates n&apos;est pas une tâche ponctuelle : c&apos;est une
                organisation permanente, souvent sous-estimée.
              </p>

              <div className="mt-10 space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
                <p>
                  Chaque mois, titulaires, adjoints et préparateurs consacrent un temps important au
                  contrôle des rayonnages. Sans méthode claire, ces contrôles deviennent irréguliers,
                  surtout lorsque le comptoir absorbe l&apos;essentiel de l&apos;attention.
                </p>
                <p>
                  Les listings papier sont difficiles à maintenir à jour : pages perdues, zones
                  oubliées, saisies en double, et aucune vision partagée de ce qui a déjà été
                  vérifié. Le risque d&apos;oublier un produit arrivant à péremption augmente avec le
                  volume de stock et le nombre de lieux de rangement.
                </p>
                <p>
                  Répartir les contrôles entre les membres de l&apos;équipe exige une organisation
                  nette des zones de stockage. Sans outil commun, chacun avance dans son coin et le
                  titulaire peine à savoir où en est réellement le contrôle des stocks en
                  pharmacie.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. SECTION B — FONCTIONNALITÉS */}
        <section id="fonctionnalites" className="py-16 sm:py-24 bg-white" aria-labelledby="features-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 id="features-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Un logiciel pour simplifier la gestion des péremptions en officine
              </h2>
              <p className="mt-4 text-slate-600">
                Des fonctions concrètes pour le suivi des dates de péremption, pensées pour une prise
                en main immédiate en pharmacie.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <p className="w-full text-center text-sm font-medium text-slate-500 sm:w-auto sm:mr-2">
                Compatible
              </p>
              {devices.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-700"
                >
                  <Icon className="size-4 text-teal-600" aria-hidden="true" />
                  {label}
                </div>
              ))}
            </div>

            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {features.map(({ icon: Icon, iconWrap, title, description }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition"
                >
                  <div className={`flex size-12 items-center justify-center rounded-xl ${iconWrap}`}>
                    <Icon className="size-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-slate-900">{title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. SECTION C — CONÇU POUR L'OFFICINE */}
        <section id="avantages" className="py-16 sm:py-24 bg-slate-100/70" aria-labelledby="avantages-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 id="avantages-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Une solution pensée pour les réalités de la pharmacie d&apos;officine
              </h2>
              <p className="mt-4 text-slate-600">
                Expiry se concentre sur le contrôle des dates de péremption — sans prétendre
                remplacer votre LGO, ni complexifier le quotidien de l&apos;équipe.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: 'Simplicité d’utilisation',
                  text: 'Une interface claire pour scanner, contrôler et marquer les zones vérifiées sans formation lourde.',
                },
                {
                  title: 'Gain de temps',
                  text: 'Moins de ressaisie, moins de listings à maintenir : le contrôle avance au rythme du rayon.',
                },
                {
                  title: 'Travail en équipe',
                  text: 'Plusieurs collaborateurs peuvent intervenir sur leurs zones, avec un suivi partagé de l’avancement.',
                },
                {
                  title: 'Suivi des zones',
                  text: 'Vous visualisez facilement quelles zones ont été contrôlées et lesquelles restent à traiter.',
                },
              ].map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. SECTION D — FONCTIONNEMENT */}
        <section id="fonctionnement" className="py-16 sm:py-24 bg-white" aria-labelledby="how-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 id="how-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Comment fonctionne le contrôle des péremptions avec Expiry ?
              </h2>
              <p className="mt-4 text-slate-600">
                Un parcours simple, aligné sur le quotidien officinal.
              </p>
            </div>

            <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 list-none p-0">
              {steps.map((step) => (
                <li
                  key={step.number}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
                >
                  <div className="flex size-10 items-center justify-center rounded-full bg-teal-600 text-sm font-bold text-white">
                    {step.number}
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{step.description}</p>
                </li>
              ))}
            </ol>

            <div className="mt-10 flex justify-center">
              <a
                href="https://app.expiry.fr/register"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-teal-700 transition"
              >
                Essayer Expiry gratuitement
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* 7. SECTION E — TARIFICATION */}
        <section id="tarifs" className="py-16 sm:py-24 bg-slate-100/70" aria-labelledby="pricing-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 id="pricing-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Un tarif simple pour votre pharmacie
              </h2>
              <p className="mt-4 text-slate-600">
                Un abonnement unique, transparent et sans engagement, pour organiser le contrôle des
                péremptions avec toute l&apos;équipe officinale.
              </p>
            </div>

            <div className="mt-12 mx-auto max-w-lg rounded-3xl border-2 border-teal-600 bg-white p-8 shadow-xl relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-teal-600 px-4 py-1 text-xs font-bold uppercase tracking-wider text-white">
                Offre Unique Officine
              </div>

              <div className="text-center">
                <h3 className="text-xl font-bold text-slate-900">Pack Pharmacie Complète</h3>
                <div className="mt-4 flex items-baseline justify-center gap-1">
                  <span className="text-4xl sm:text-5xl font-extrabold text-slate-900">
                    14<span className="text-2xl sm:text-3xl">,90</span>€
                  </span>
                  <span className="text-slate-500 font-medium">HT / mois</span>
                </div>
                <p className="mt-2 text-xs text-slate-500">7 jours d&apos;essai offerts • Sans engagement</p>
                <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                  Accès pour l&apos;équipe officinale selon les conditions de l&apos;offre : un tarif
                  clair pour démarrer le suivi des dates sans friction administrative.
                </p>
              </div>

              <ul className="mt-8 space-y-4 text-sm text-slate-700">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="size-5 text-teal-600 shrink-0" aria-hidden="true" />
                  <span>Accès pour toute l&apos;équipe (titulaire, adjoints, préparateurs)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="size-5 text-teal-600 shrink-0" aria-hidden="true" />
                  <span>Gestion des zones de stockage</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="size-5 text-teal-600 shrink-0" aria-hidden="true" />
                  <span>Import des zones par fichier CSV</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="size-5 text-teal-600 shrink-0" aria-hidden="true" />
                  <span>Export PDF des listes de contrôle</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="size-5 text-teal-600 shrink-0" aria-hidden="true" />
                  <span>Nettoyage automatique des scans obsolètes (+3 mois)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="size-5 text-teal-600 shrink-0" aria-hidden="true" />
                  <span>Support par email</span>
                </li>
              </ul>

              <div className="mt-8">
                <a
                  href="https://app.expiry.fr/register"
                  className="block w-full rounded-xl bg-teal-600 py-3.5 text-center text-sm font-semibold text-white shadow-md hover:bg-teal-700 transition"
                >
                  Tester gratuitement pendant 7 jours
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 8. SECTION F — FAQ */}
        <FaqSection />

        {/* 9. MAILLAGE BLOG */}
        <section id="ressources" className="py-16 sm:py-24 bg-slate-100/70" aria-labelledby="ressources-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 id="ressources-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Ressources pour mieux organiser le contrôle des péremptions
              </h2>
              <p className="mt-4 text-slate-600">
                Guides pratiques issus du blog Expiry, utiles avant même de digitaliser vos
                contrôles.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {blogLinks.map((item) => (
                <article
                  key={item.to}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition"
                >
                  <div className="flex items-start gap-3">
                    <ListChecks className="mt-0.5 size-5 shrink-0 text-teal-600" aria-hidden="true" />
                    <div>
                      <h3 className="text-base font-semibold text-slate-900">
                        <Link to={item.to} className="hover:text-teal-700">
                          {item.title}
                        </Link>
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.description}</p>
                      <Link
                        to={item.to}
                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800"
                      >
                        Lire l&apos;article
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800"
              >
                Voir tous les articles du blog
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* 10. FOOTER */}
      <footer className="border-t border-slate-200 bg-slate-900 text-slate-400 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="flex size-7 items-center justify-center rounded-lg bg-teal-600 text-white">
              <ShieldCheck className="size-4" aria-hidden="true" />
            </div>
            <span className="text-lg font-bold text-white">Expiry.fr</span>
          </div>

          <p className="text-xs text-slate-500 text-center md:text-left">
            © 2026 Expiry. Logiciel de gestion des péremptions en pharmacie. Tous droits réservés.
          </p>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs" aria-label="Pied de page">
            <a href="https://app.expiry.fr/login" className="hover:text-white">
              Accès Espace Pharmacie
            </a>
            <Link to="/blog" className="hover:text-white">
              Blog
            </Link>
            <Link to="/mentions-legales" className="hover:text-white">
              Mentions Légales
            </Link>
            <Link to="/politique-de-confidentialite" className="hover:text-white">
              Confidentialité
            </Link>
            <Link to="/conditions-d-utilisation" className="hover:text-white">
              Conditions d’utilisation
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}
