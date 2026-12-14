import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ShieldCheck } from 'lucide-react'

export default function PolitiqueConfidentialite() {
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
            <ShieldCheck className="size-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              POLITIQUE DE CONFIDENTIALITÉ
            </h1>
            <p className="text-xs text-slate-500 mt-1">Dernière mise à jour : 9 novembre 2026</p>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed mb-8 border-b border-slate-100 pb-6">
          <strong>Expiry.fr</strong> accorde une attention particulière à la protection des données personnelles de ses utilisateurs et à la confidentialité des informations gérées par les équipes officinales. Cette politique explique simplement quelles données nous collectons, pourquoi nous les utilisons et quels sont vos droits.
        </p>

        <div className="space-y-8 text-sm text-slate-600 leading-relaxed">
          {/* 1. Responsable du traitement */}
          <section>
            <h2 className="text-base font-bold text-slate-900 mb-2">1. Responsable du traitement</h2>
            <p>Le responsable du traitement des données est :</p>
            <div className="mt-2 rounded-xl bg-slate-50 p-4 border border-slate-200/80 text-xs text-slate-700 font-mono">
              <strong>Expiry.fr</strong><br />
              ISyMAQ Software<br />
              Adresse : 9 rue Jankowski 72000 LE MANS<br />
              SIRET : 50853132400012<br />
              Pour toute question concernant vos données personnelles : <strong>contact@expiry.fr</strong>
            </div>
          </section>

          {/* 2. Données collectées */}
          <section>
            <h2 className="text-base font-bold text-slate-900 mb-2">2. Données collectées</h2>
            <p>
              <strong>Expiry.fr</strong> est une application SaaS destinée exclusivement aux professionnels de la pharmacie d'officine. Nous limitons les informations collectées à celles strictement nécessaires au fonctionnement du service et à la relation commerciale.
            </p>
            <p className="mt-2">Selon votre utilisation du service, nous pouvons notamment collecter :</p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-600">
              <li>Le nom et le numéro d'identification (SIRET) de votre pharmacie ;</li>
              <li>Votre adresse e-mail professionnelle et vos identifiants de connexion (sessions sécurisées JWT) ;</li>
              <li>Les coordonnées des membres de l'équipe officinale ayant un accès (préparateurs, adjoints, titulaires) ;</li>
              <li>Les structures d'inventaire de vos rayonnages (zones de stockage importées ou créées) ;</li>
              <li>L'adresse e-mail utilisée pour la facturation ;</li>
              <li>Certaines données techniques indispensables au fonctionnement et à la sécurité du service (adresse IP, journaux d'accès).</li>
            </ul>
            <p className="mt-3">
              Les informations bancaires nécessaires au paiement de l'abonnement sont traitées directement par notre prestataire de paiement sécurisé <strong>Stripe</strong>. Expiry.fr ne stocke aucune donnée de carte bancaire.
            </p>
            <div className="mt-3 rounded-lg bg-teal-50/60 p-3 border border-teal-200 text-teal-900 text-xs font-medium">
              ℹ️ <strong>Expiry.fr n'a aucunement vocation à collecter des données concernant les patients ou leur santé.</strong> L'application traite uniquement la gestion logistique des péremptions de produits en officine.
            </div>
          </section>

          {/* 3. Pourquoi utilisons-nous ces données ? */}
          <section>
            <h2 className="text-base font-bold text-slate-900 mb-2">3. Pourquoi utilisons-nous ces données ?</h2>
            <p>Nous utilisons ces informations pour :</p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-600">
              <li>Créer et gérer l'accès sécurisé à votre espace officine (isolation des données par pharmacie) ;</li>
              <li>Vous permettre de tester l'application pendant les 7 jours d'essai gratuit puis de l'utiliser au quotidien ;</li>
              <li>Gérer votre abonnement et émettre vos factures ;</li>
              <li>Assurer le nettoyage automatique et la maintenance technique de vos stocks obsolètes ;</li>
              <li>Assurer le support technique et répondre à vos demandes officinales ;</li>
              <li>Garantir la sécurité et le bon fonctionnement de l'infrastructure SaaS ;</li>
              <li>Vous informer des mises à jour fonctionnelles d'Expiry.fr.</li>
            </ul>
          </section>

          {/* 4. Bases légales */}
          <section>
            <h2 className="text-base font-bold text-slate-900 mb-2">4. Bases légales des traitements</h2>
            <p>Selon leur finalité, les traitements réalisés par Expiry.fr reposent sur :</p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-600">
              <li><strong>L'exécution de nos engagements contractuels</strong> : création de compte, gestion de l'essai gratuit, suivi du stock et des péremptions, support technique ;</li>
              <li><strong>Le respect de nos obligations légales</strong> : facturation, comptabilité et archivage légal ;</li>
              <li><strong>Notre intérêt légitime</strong> : assurer la sécurité informatique de l'application, prévenir les fraudes, améliorer l'outil et communiquer auprès de nos utilisateurs professionnels.</li>
            </ul>
            <p className="mt-2 text-xs text-slate-500">
              Vous pouvez vous opposer à tout moment aux communications d'information non essentielles en nous écrivant.
            </p>
          </section>

          {/* 5. Destinataires et prestataires */}
          <section>
            <h2 className="text-base font-bold text-slate-900 mb-2">5. Destinataires et prestataires de services</h2>
            <p>
              Vos données ne sont jamais revendues ni cédées à des tiers. Elles sont accessibles uniquement aux personnes habilitées au sein d'Expiry.fr et à nos prestataires techniques nécessaires au service :
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1.5 text-slate-600">
              <li><strong>Vercel Inc.</strong> : Hébergement du site vitrine, de l'application frontend et exécution des tâches de maintenance programmées (Cron Jobs) ;</li>
              <li><strong>Neon Inc. (PostgreSQL)</strong> : Hébergement sécurisé de la base de données relationnelle avec isolation multi-tenant (RLS) ;</li>
              <li><strong>Stripe Inc.</strong> : Traitement sécurisé des paiements et gestion des abonnements mensualisés.</li>
            </ul>
          </section>

          {/* 6. Transferts de données hors EEE */}
          <section>
            <h2 className="text-base font-bold text-slate-900 mb-2">6. Transferts de données hors de l'Espace Économique Européen</h2>
            <p>
              Certains de nos prestataires d'infrastructures cloud (notamment Vercel et Stripe) peuvent traiter des données en dehors de l'Espace Économique Européen. Ces transferts sont rigoureusement encadrés conformément au RGPD, notamment au moyen de décisions d'adéquation ou de clauses contractuelles types approuvées par la Commission Européenne.
            </p>
          </section>

          {/* 7. Durée de conservation */}
          <section>
            <h2 className="text-base font-bold text-slate-900 mb-2">7. Durée de conservation</h2>
            <p>Nous ne conservons pas vos données plus longtemps que nécessaire :</p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-600">
              <li><strong>Données de stock et d'inventaire</strong> : Conservées pendant la durée de l'abonnement. Un nettoyage automatique supprime les historiques obsolètes au-delà de 3 mois ;</li>
              <li><strong>Données du compte pharmacie</strong> : Conservées pendant toute la durée d'utilisation de l'application, puis supprimées à la clôture du compte ;</li>
              <li><strong>Factures et pièces comptables</strong> : Conservées pendant 10 ans conformément aux obligations légales du Code de commerce ;</li>
              <li><strong>Journaux techniques (logs)</strong> : Conservés pour une durée temporaire limitée à ce qui est nécessaire pour la sécurité et le diagnostic.</li>
            </ul>
          </section>

          {/* 8. Vos droits */}
          <section>
            <h2 className="text-base font-bold text-slate-900 mb-2">8. Vos droits (RGPD)</h2>
            <p>Conformément à la réglementation européenne, vous disposez des droits suivants :</p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-600">
              <li>Droit d'accès et de rectification de vos données ;</li>
              <li>Droit à l'effacement (« droit à l'oubli ») de vos informations ;</li>
              <li>Droit à la limitation du traitement et droit de vous opposer à un traitement ;</li>
              <li>Droit à la portabilité des données d'inventaire de votre pharmacie.</li>
            </ul>
            <p className="mt-3">
              Pour exercer l'un de ces droits, contactez-nous à : <strong>contact@expiry.fr</strong>. Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation auprès de la <strong>CNIL</strong> (cnil.fr).
            </p>
          </section>

          {/* 9. Cookies et données techniques */}
          <section>
            <h2 className="text-base font-bold text-slate-900 mb-2">9. Cookies et données techniques</h2>
            <p>
              Expiry.fr utilise exclusivement des jetons de session (JWT) et des stockage locaux/cookies strictement nécessaires au fonctionnement de l'application (maintien de votre connexion sécurisée, mémorisation de l'officine active).
            </p>
            <p className="mt-1">
              Ces éléments techniques ne sont utilisés à **aucune fin publicitaire ou de ciblage commercial**.
            </p>
          </section>

          {/* 10. Sécurité des données */}
          <section>
            <h2 className="text-base font-bold text-slate-900 mb-2">10. Sécurité des données</h2>
            <p>
              Nous mettons en œuvre des mesures techniques modernes (chiffrement HTTPS/TLS, jetons de sécurité JWT, jetons secrets `CRON_SECRET`, isolation RLS en base de données) afin de protéger vos données contre toute perte, altération ou accès non autorisé.
            </p>
          </section>

          {/* 11. Modification de la politique */}
          <section className="border-t border-slate-100 pt-6">
            <h2 className="text-base font-bold text-slate-900 mb-2">11. Modification de cette politique</h2>
            <p>
              Cette politique de confidentialité peut évoluer pour refléter les évolutions de nos services ou de la législation. La date de dernière mise à jour est systématiquement indiquée en haut de cette page.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}