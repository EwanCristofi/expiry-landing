import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CalendarDays, Clock } from 'lucide-react'
import { blogPosts } from './blogPosts'

export default function Blog() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-teal-600 hover:text-teal-700 mb-8"
        >
          <ArrowLeft className="size-4" /> Retour à l'accueil
        </Link>

        <header className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">Blog Expiry</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Conseils pour la gestion des péremptions en pharmacie
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-2xl">
            Guides et bonnes pratiques destinés aux titulaires, adjoints et préparateurs
            pour sécuriser le stock officinal et limiter les pertes liées aux dates.
          </p>
        </header>

        <div className="space-y-5">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm hover:shadow-md transition"
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="size-3.5" aria-hidden="true" />
                  <time dateTime={post.date}>{post.dateLabel}</time>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-3.5" aria-hidden="true" />
                  {post.readingTime} de lecture
                </span>
              </div>

              <h2 className="mt-3 text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                <Link to={`/blog/${post.slug}`} className="hover:text-teal-700 transition">
                  {post.title}
                </Link>
              </h2>

              <p className="mt-3 text-sm text-slate-600 leading-relaxed">{post.description}</p>

              <Link
                to={`/blog/${post.slug}`}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800"
              >
                Lire l'article
                <ArrowRight className="size-4" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
