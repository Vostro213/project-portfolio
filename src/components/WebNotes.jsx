import { usePreferences } from '../lib/preferencesContext.js'

const notes = [
  { number: '01', category: 'noteDesktopCategory', title: 'noteDesktopTitle', copy: 'noteDesktopCopy', icon: 'fa-desktop' },
  { number: '02', category: 'noteAssistantCategory', title: 'noteAssistantTitle', copy: 'noteAssistantCopy', icon: 'fa-comment-dots' },
  { number: '03', category: 'noteTestingCategory', title: 'noteTestingTitle', copy: 'noteTestingCopy', icon: 'fa-check-double' },
  { number: '04', category: 'noteRetailCategory', title: 'noteRetailTitle', copy: 'noteRetailCopy', icon: 'fa-receipt' },
]

export default function WebNotes() {
  const { t } = usePreferences()

  return (
    <section className="web-notes" aria-labelledby="web-notes-title">
      <div className="container-x">
        <div className="web-notes-heading" data-reveal="up">
          <span className="eyebrow">{t('webNotesEyebrow')}</span>
          <h2 id="web-notes-title">{t('webNotesTitle')}</h2>
          <p>{t('webNotesLead')}</p>
        </div>

        <div className="web-notes-grid">
          {notes.map((note, index) => (
            <article
              key={note.number}
              className={`web-note-card web-note-card--${index + 1}`}
              data-reveal="scale"
              data-reveal-delay={String(index * 0.1)}
            >
              <div className="web-note-topline">
                <span className="web-note-index">{note.number} / 04</span>
                <i className={`fas ${note.icon}`} aria-hidden="true" />
              </div>
              <span className="web-note-category">{t(note.category)}</span>
              <h3>{t(note.title)}</h3>
              <p>{t(note.copy)}</p>
              <span className="web-note-accent" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
