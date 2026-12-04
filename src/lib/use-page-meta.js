import { useEffect } from 'react'

const DEFAULT_TITLE = 'Sofsure | Technology with Intent'
const DEFAULT_DESCRIPTION =
  'Sofsure is an AI-first technology company building intelligent models, agentic AI systems, enterprise platforms, and connected digital solutions across EdTech, Governance, AI Model, Logistics, Financial Solutions, Supply Chain, Health Solutions, and Media Tech.'

export function usePageMeta({ title, description } = {}) {
  useEffect(() => {
    document.title = title ? `${title} | Sofsure` : DEFAULT_TITLE
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', description ?? DEFAULT_DESCRIPTION)
  }, [title, description])
}