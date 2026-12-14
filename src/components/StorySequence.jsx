import { usePreferences } from '../lib/preferencesContext.js'

const conversations = [
  ['questionOffline', 'answerOffline'],
  ['questionTested', 'answerTested'],
  ['questionBusiness', 'answerBusiness'],
  ['questionWeb', 'answerWeb'],
]

export default function StorySequence() {
  const { t } = usePreferences()

  return (
    <section className="story-sequence" aria-labelledby="story-title">
      <div className="container-x story-layout">
        <div className="story-intro" data-reveal="left">
          <span className="eyebrow">{t('storyEyebrow')}</span>
          <h2 id="story-title" className="story-title">
            {t('storyTitle')}
          </h2>
          <p>{t('storySubtitle')}</p>
          <span className="story-orbit story-orbit--one" aria-hidden="true" />
          <span className="story-orbit story-orbit--two" aria-hidden="true" />
        </div>

        <div className="story-chat" aria-label={t('storyEyebrow')}>
          <div className="story-chat__top" data-reveal="up">
            <span className="story-avatar">SI</span>
            <span>
              <strong>Saim Ishak</strong>
              <small>{t('fullStack')}</small>
            </span>
            <span className="story-online" aria-label={t('availableForWork')} />
          </div>

          {conversations.map(([question, answer], index) => (
            <div
              key={question}
              className="story-exchange"
              data-reveal={index % 2 === 0 ? 'right' : 'left'}
              data-reveal-delay={String(index * 0.06)}
            >
              <div className="story-bubble story-bubble--question">
                <span>{t(question)}</span>
                <small>{`0${index + 1} · ${t('chapter')}`}</small>
              </div>
              <div className="story-bubble story-bubble--answer">
                <span className="story-avatar story-avatar--small">SI</span>
                <p>{t(answer)}</p>
              </div>
            </div>
          ))}
          <div className="story-chat__typing" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
    </section>
  )
}
