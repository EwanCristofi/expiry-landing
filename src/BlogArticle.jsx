import React from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CalendarDays, Clock } from 'lucide-react'
import { getPostBySlug } from './blogPosts'

export default function BlogArticle() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)

  if (!post) {
    return <Navigate to="/blog" replace />
  }

  const relatedPosts = (post.relatedSlugs || [])
    .map((relatedSlug) => getPostBySlug(relatedSlug))
    .filter(Boolean)

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-teal-600 hover:text-teal-700 mb-8"
        >
          <ArrowLeft className="size-4" /> Retour au blog
        </Link>

        <header className="mb-8 border-b border-slate-200 pb-8">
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

          <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">{post.description}</p>
        </header>

        <div className="space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
          {post.content.map((block, index) => {
            if (block.type === 'h2') {
              return (
                <h2 key={index} className="pt-2 text-xl font-bold tracking-tight text-slate-900">
                  {block.text}
                </h2>
              )
            }
            if (block.type === 'h3') {
              return (
                <h3 key={index} className="pt-1 text-lg font-semibold tracking-tight text-slate-900">
                  {block.text}
                </h3>
              )
            }
            if (block.type === 'checklist') {
              return (
                <aside
                  key={index}
                  className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm"
                  aria-labelledby={`checklist-${index}`}
                >
                  <h2
                    id={`checklist-${index}`}
                    className="text-lg font-bold tracking-tight text-slate-900"
                  >
                    {block.title}
                  </h2>
                  <ol className="mt-4 list-decimal space-y-2 pl-5">
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                </aside>
              )
            }
            if (block.type === 'table') {
              return (
                <div key={index} className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <table className="min-w-full border-collapse text-left text-sm">
                    <thead className="bg-slate-50 text-slate-900">
                      <tr>
                        {block.headers.map((header) => (
                          <th
                            key={header}
                            scope="col"
                            className="border-b border-slate-200 px-3 py-3 font-semibold sm:px-4"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {block.rows.map((row) => (
                        <tr key={row.join('|')} className="align-top odd:bg-white even:bg-slate-50/60">
                          {row.map((cell, cellIndex) => (
                            <td
                              key={`${cell}-${cellIndex}`}
                              className="border-b border-slate-100 px-3 py-3 text-slate-700 sm:px-4"
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            }
            if (block.type === 'ol') {
              return (
                <ol key={index} className="list-decimal space-y-2 pl-5">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              )
            }
            if (block.type === 'ul') {
              return (
                <ul key={index} className="list-disc space-y-2 pl-5">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )
            }
            if (block.parts) {
              return (
                <p key={index}>
                  {block.parts.map((part, partIndex) =>
                    part.to ? (
                      <Link
                        key={partIndex}
                        to={part.to}
                        className="font-medium text-teal-700 underline underline-offset-2 hover:text-teal-800"
                      >
                        {part.text}
                      </Link>
                    ) : (
                      <span key={partIndex}>{part.text}</span>
                    ),
                  )}
                </p>
              )
            }
            return <p key={index}>{block.text}</p>
          })}
        </div>

        {relatedPosts.length > 0 && (
          <aside className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">À lire aussi</h2>
            <ul className="mt-4 space-y-3">
              {relatedPosts.map((related) => (
                <li key={related.slug}>
                  <Link
                    to={`/blog/${related.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800"
                  >
                    {related.title}
                    <ArrowRight className="size-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        )}

        <div className="mt-10 rounded-2xl border border-teal-200 bg-teal-50/70 p-6">
          <h2 className="text-lg font-bold text-slate-900">
            Automatisez le contrôle des péremptions dans votre officine
          </h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Expiry aide les pharmacies à scanner plus vite, contrôler les échéances par zone et réduire les pertes liées aux dates.
          </p>
          <a
            href="https://app.expiry.fr/register"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 transition"
          >
            Essai gratuit 7 jours
            <ArrowRight className="size-4" />
          </a>
        </div>
      </article>
    </div>
  )
}
