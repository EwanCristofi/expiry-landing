import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, FileText } from 'lucide-react'

export default function ConditionsUtilisation() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans text-slate-900">
      <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-sm">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-teal-600 hover:text-teal-700 mb-8 transition"
        >
          <ArrowLeft className="size-4" /> Retour à l'accueil
        </Link>

        <div className="flex items-center gap-3 mb-6">
          <div className="flex size-10 items-center justify-center rounded-xl bg-teal-600 text-white shadow-md shadow-teal-600/20">
            <FileText className="size-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              CONDITIONS D’UTILISATION
            </h1>
            <p className="text-xs text-slate-500 mt-1">Dernière mise à jour : 29 novembre 2026</p>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed mb-8 border-b border-slate-100 pb-6">
          Les présentes conditions générales d’utilisation (« CGU ») régissent l’accès et l’usage du
          service <strong>Expiry.fr</strong>, édité par ISyMAQ Software. En créant un compte ou en
          utilisant l’application, vous acceptez sans réserve ces conditions.
        </p>

        <div className="space-y-8 text-sm text-slate-600 leading-relaxed">
          <section>
            <h2 className="text-base font-bold text-slate-900 mb-2">1. Éditeur du service</h2>
            <p>Le service Expiry.fr est édité par :</p>
            <div className="mt-2 rounded-xl bg-slate-50 p-4 border border-slate-200/80 text-xs text-slate-700 font-mono">
              <strong>Expiry.fr</strong>
              <br />
              ISyMAQ Software
              <br />
              Adresse : 9 rue Jankowski 72000 LE MANS
              <br />
              SIRET : 50853132400012
              <br />
              Contact : <strong>contact@expiry.fr</strong>
            </div>
          </section>

          <section>
            <h2 className="text-base font-bold text-slate-900 mb-2">2. Objet du service</h2>
            <p>
              Expiry.fr est une application SaaS destinée aux professionnels de la pharmacie
              d’officine. Elle permet notamment de suivre les dates de péremption des produits en
              stock, d’organiser le contrôle par zones, de scanner les références et de contrôler
              les échéances par mois et par zone.
            </p>
            <p className="mt-2">
              Le service est un outil d’aide à la gestion logistique. Il ne se substitue pas aux
              obligations réglementaires du pharmacien titulaire, ni au logiciel de gestion
              officinale (LGO), ni au jugement professionnel de l’équipe.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-slate-900 mb-2">3. Accès et compte utilisateur</h2>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-600">
              <li>
                L’accès est réservé aux pharmacies et à leurs collaborateurs autorisés (titulaire,
                adjoints, préparateurs, responsables stock) ;
              </li>
              <li>
                Vous vous engagez à fournir des informations exactes lors de l’inscription (identité
                de l’officine, e-mail professionnel, etc.) ;
              </li>
              <li>
                Les identifiants sont personnels : vous êtes responsable de leur confidentialité et
                des actions réalisées depuis votre compte ;
              </li>
              <li>
                En cas d’accès non autorisé suspecté, contactez-nous sans délai à{' '}
                <strong>contact@expiry.fr</strong>.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-slate-900 mb-2">4. Essai gratuit</h2>
            <p>
              Un essai gratuit de <strong>7 jours</strong> peut être proposé à l’inscription, sans
              engagement. À l’issue de la période d’essai, l’accès au service se poursuit selon
              l’abonnement choisi, sauf résiliation de votre part avant échéance selon les modalités
              indiquées dans l’application ou auprès du support.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-slate-900 mb-2">5. Abonnement et paiement</h2>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-600">
              <li>
                L’offre tarifaire en vigueur est présentée sur le site (notamment le tarif mensuel
                affiché) ;
              </li>
              <li>
                Les paiements sont traités de manière sécurisée par notre prestataire{' '}
                <strong>Stripe</strong>. Expiry.fr ne conserve aucune donnée de carte bancaire ;
              </li>
              <li>
                Sauf mention contraire, l’abonnement est sans engagement et résiliable selon les
                conditions affichées dans l’espace client ;
              </li>
              <li>
                En cas de défaut de paiement, l’accès au service peut être suspendu après
                information préalable.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-slate-900 mb-2">6. Obligations de l’utilisateur</h2>
            <p>En utilisant Expiry.fr, vous vous engagez notamment à :</p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-600">
              <li>Utiliser le service conformément à sa destination professionnelle en officine ;</li>
              <li>
                Ne pas tenter d’accéder aux données d’une autre pharmacie ni de compromettre la
                sécurité de la plateforme ;
              </li>
              <li>
                Ne pas saisir de données de santé relatives aux patients : le service n’est pas
                conçu pour traiter des dossiers patients ;
              </li>
              <li>
                Vérifier sur le terrain les informations critiques (dates, lots, CIP) avant toute
                décision de dispensation, retour fournisseur ou destruction.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-slate-900 mb-2">7. Propriété intellectuelle</h2>
            <p>
              L’ensemble des éléments constitutifs d’Expiry.fr (logiciel, marques, logos, textes,
              interfaces, bases de données, documentation) est protégé par le droit de la propriété
              intellectuelle. Toute reproduction, adaptation ou diffusion non autorisée est
              interdite.
            </p>
            <p className="mt-2">
              Les données que vous saisissez dans le cadre de votre officine restent sous votre
              responsabilité. Vous conservez vos droits sur ces contenus, dans le respect de notre{' '}
              <Link
                to="/politique-de-confidentialite"
                className="font-medium text-teal-700 hover:text-teal-800 underline underline-offset-2"
              >
                Politique de confidentialité
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-slate-900 mb-2">8. Disponibilité et maintenance</h2>
            <p>
              Nous nous efforçons d’assurer une disponibilité continue du service. Des interruptions
              peuvent toutefois survenir (maintenance, mises à jour, incidents techniques ou force
              majeure). Dans la mesure du possible, les opérations planifiées sont réalisées de
              manière à limiter l’impact sur l’activité officinale.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-slate-900 mb-2">9. Responsabilité</h2>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-600">
              <li>
                Expiry.fr est un outil d’aide à la décision logistique ; la responsabilité de la
                conformité du stock et de la dispensation reste celle du pharmacien titulaire ;
              </li>
              <li>
                Dans les limites autorisées par la loi, la responsabilité d’ISyMAQ Software est
                limitée aux dommages directs et prévisibles liés à l’utilisation du service, à
                l’exclusion des pertes d’exploitation, pertes de marge ou préjudices indirects ;
              </li>
              <li>
                L’utilisateur demeure seul responsable de la qualité des données saisies et des
                actions menées suite aux informations et contrôles affichés dans l’application.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-slate-900 mb-2">10. Résiliation</h2>
            <p>
              Vous pouvez cesser d’utiliser le service et résilier votre abonnement selon les
              modalités prévues dans l’espace client ou en contactant{' '}
              <strong>contact@expiry.fr</strong>. Nous pouvons suspendre ou résilier l’accès en cas
              de manquement grave aux présentes CGU, d’usage frauduleux ou de non-paiement, après
              information lorsque cela est possible.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-slate-900 mb-2">11. Données personnelles</h2>
            <p>
              Le traitement des données personnelles est décrit dans la{' '}
              <Link
                to="/politique-de-confidentialite"
                className="font-medium text-teal-700 hover:text-teal-800 underline underline-offset-2"
              >
                Politique de confidentialité
              </Link>
              . Pour toute question : <strong>contact@expiry.fr</strong>.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-slate-900 mb-2">12. Droit applicable et litiges</h2>
            <p>
              Les présentes CGU sont régies par le droit français. À défaut de résolution amiable,
              les litiges relatifs à leur interprétation ou à leur exécution seront soumis aux
              tribunaux compétents du ressort du siège d’ISyMAQ Software, sous réserve des règles
              d’ordre public applicables.
            </p>
          </section>

          <section className="border-t border-slate-100 pt-6">
            <h2 className="text-base font-bold text-slate-900 mb-2">13. Modification des CGU</h2>
            <p>
              Ces conditions d’utilisation peuvent évoluer pour refléter les évolutions du service
              ou de la législation. La date de dernière mise à jour est indiquée en haut de cette
              page. La poursuite de l’utilisation du service après publication vaut acceptation des
              nouvelles conditions, dans les limites prévues par la loi.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
