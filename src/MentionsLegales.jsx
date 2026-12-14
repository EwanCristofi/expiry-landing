import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function MentionsLegales() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans text-slate-900">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-teal-600 hover:text-teal-700 mb-6">
          <ArrowLeft className="size-4" /> Retour à l'accueil
        </Link>
        
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-6">Mentions Légales</h1>
        
        <div className="space-y-6 text-sm text-slate-600 leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-slate-900 mb-2">1. Éditeur du site</h2>
            <p>Le site <strong>expiry.fr</strong> est édité par :</p>
            <p className="mt-2">
              ISyMAQ Software<br />
              Adresse : 9 rue Jankowski 72000 LE MANS<br />
              SIRET : 50853132400012<br />
              Email de contact : contact@expiry.fr
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-slate-900 mb-2">2. Hébergement</h2>
            <p>
              Le site est hébergé par <strong>Vercel Inc.</strong><br />
              Adresse : 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis (Site web : vercel.com).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-slate-900 mb-2">3. Propriété intellectuelle</h2>
            <p>
              L'ensemble de ce site relève de la législation française et internationale sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}