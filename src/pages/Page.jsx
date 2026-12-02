import usePageTitle from './usePageTitle.js'

export default function Page({ title }) {
  usePageTitle(title)
  return (
    <section className="container">
      <h1>{title}</h1>
      <div className="card">
        <p>Inhalt folgt.</p>
      </div>
    </section>
  )
}
