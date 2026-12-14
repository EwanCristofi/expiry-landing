import React from 'react'

const faqItems = [
  {
    question: 'Comment gérer les dates de péremption dans une pharmacie ?',
    answer:
      'La méthode la plus fiable consiste à découper l’officine en zones de stockage (comptoir, réserve, frigos, tiroirs), à planifier des contrôles réguliers et à tracer chaque vérification. Un logiciel dédié remplace les listings papier et limite les oublis entre les membres de l’équipe.',
  },
  {
    question: 'Pourquoi utiliser un logiciel de gestion des péremptions ?',
    answer:
      'Un logiciel centralise le suivi des dates, accélère les contrôles par scan et donne une vision claire des zones déjà vérifiées. L’objectif est de gagner du temps en rayon, de réduire les produits périmés oubliés et de faciliter le travail collectif en officine.',
  },
  {
    question: 'Comment fonctionne le scan des produits avec Expiry ?',
    answer:
      'Vous sélectionnez une zone active, puis scannez les boîtes avec une douchette (lecteur code-barres USB) ou la caméra du smartphone. Expiry enregistre le contrôle ; en cas d’erreur, vous pouvez annuler immédiatement le dernier scan.',
  },
  {
    question: 'Peut-on gérer plusieurs zones de stockage ?',
    answer:
      'Oui. Vous créez autant de zones que nécessaire (rayons, réserves, frigos, etc.), manuellement ou via un import CSV. Chaque contrôle est rattaché à une zone, ce qui permet de répartir le travail et de suivre l’avancement zone par zone.',
  },
  {
    question: 'Peut-on utiliser Expiry sur smartphone et tablette ?',
    answer:
      'Oui. Expiry est une application web responsive, utilisable sur smartphone, tablette et PC. Le scan peut se faire via la caméra du mobile ou via une douchette branchée en mode clavier.',
  },
  {
    question: 'Combien coûte le logiciel Expiry ?',
    answer:
      'L’abonnement est à 14,90 € HT par mois, sans engagement, avec 7 jours d’essai gratuit. L’offre couvre l’accès pour l’équipe officinale selon les conditions affichées.',
  },
  {
    question: 'Peut-on utiliser Expiry avec plusieurs collaborateurs ?',
    answer:
      'Oui. Le titulaire (compte administrateur) peut créer des comptes collaborateurs, définir des rôles et, si besoin, limiter l’accès à certaines zones. Toute l’équipe peut ainsi participer aux contrôles sans partager un seul identifiant.',
  },
]

export default function FaqSection() {
  return (
    <section id="faq" className="py-16 sm:py-24 bg-white" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 id="faq-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Questions fréquentes sur la gestion des péremptions
          </h2>
          <p className="mt-4 text-slate-600">
            Réponses concrètes pour les titulaires et les équipes officinales qui évaluent un
            logiciel de suivi des dates.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {faqItems.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-slate-200 bg-slate-50 open:bg-white open:shadow-sm transition"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-semibold text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <span
                  className="flex size-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition group-open:rotate-45 group-open:border-teal-200 group-open:text-teal-700"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <div className="border-t border-slate-200 px-5 py-4 text-sm text-slate-600 leading-relaxed">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
