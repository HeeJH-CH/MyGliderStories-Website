import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { scrollToId } from '../lib/hooks'

export type Chapter = { id: string; label: string }

export function ChapterRail({ chapters }: { chapters: Chapter[] }) {
  const [active, setActive] = useState(chapters[0]?.id ?? '')

  useEffect(() => {
    const sections = chapters
      .map((chapter) => ({ id: chapter.id, node: document.getElementById(chapter.id) }))
      .filter((entry): entry is { id: string; node: HTMLElement } => Boolean(entry.node))
    if (!sections.length) return

    const update = () => {
      /* The chapter whose top has passed 40% of the viewport is the one being read. */
      const line = window.scrollY + window.innerHeight * 0.4
      let current = sections[0].id
      sections.forEach((section) => {
        const top = section.node.getBoundingClientRect().top + window.scrollY
        if (top <= line) current = section.id
      })
      setActive((previous) => (previous === current ? previous : current))
    }

    /* Ten rect reads at most ten times a second: cheap, and it keeps working
       even when the tab is backgrounded and frames are not being produced. */
    let last = 0
    const onScroll = () => {
      const now = performance.now()
      if (now - last < 100) return
      last = now
      update()
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [chapters])

  const rail = (
    <nav className="chapter-rail" aria-label="Page sections">
      {chapters.map((chapter) => (
        <button
          key={chapter.id}
          type="button"
          className={`chapter-rail__item ${active === chapter.id ? 'is-active' : ''}`}
          onClick={() => {
            setActive(chapter.id)
            scrollToId(chapter.id, 0)
          }}
          aria-current={active === chapter.id ? 'true' : undefined}
        >
          <span className="chapter-rail__label">{chapter.label}</span>
          <span className="chapter-rail__dot" aria-hidden="true" />
        </button>
      ))}
    </nav>
  )

  /* Rendered at body level: the route's page-in transform would otherwise make
     it a fixed-position child of <main> instead of the viewport. */
  return createPortal(rail, document.body)
}
