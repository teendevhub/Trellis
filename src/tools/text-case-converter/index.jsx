import { useMemo, useState } from 'react'
import ToolPage from '../../components/ToolPage'
import CopyButton from '../../components/CopyButton'
import meta from './meta'

const CASES = [
  { id: 'lower', label: 'lowercase' },
  { id: 'upper', label: 'UPPERCASE' },
  { id: 'title', label: 'Title Case' },
  { id: 'sentence', label: 'Sentence case' },
  { id: 'camel', label: 'camelCase' },
  { id: 'pascal', label: 'PascalCase' },
  { id: 'snake', label: 'snake_case' },
  { id: 'kebab', label: 'kebab-case' },
]

function getWords(text) {
  const separated = text
    .replace(/([\p{Lu}])([\p{Lu}][\p{Ll}])/gu, '$1 $2')
    .replace(/([\p{Ll}\p{N}])([\p{Lu}])/gu, '$1 $2')
  return separated.match(/[\p{L}\p{N}]+/gu) ?? []
}

function convertCase(text, style) {
  const lower = text.toLocaleLowerCase()

  switch (style) {
    case 'lower':
      return lower
    case 'upper':
      return text.toLocaleUpperCase()
    case 'title':
      return lower.replace(/(^|\s)(\p{L})/gu, (_, prefix, letter) => prefix + letter.toLocaleUpperCase())
    case 'sentence':
      return lower.replace(/\p{L}/u, (letter) => letter.toLocaleUpperCase())
    case 'camel':
    case 'pascal': {
      const words = getWords(text).map((word) => word.toLocaleLowerCase())
      const joined = words.map((word) => word[0].toLocaleUpperCase() + word.slice(1)).join('')
      return style === 'camel' && joined ? joined[0].toLocaleLowerCase() + joined.slice(1) : joined
    }
    case 'snake':
      return getWords(text).map((word) => word.toLocaleLowerCase()).join('_')
    case 'kebab':
      return getWords(text).map((word) => word.toLocaleLowerCase()).join('-')
    default:
      return text
  }
}

export default function TextCaseConverter() {
  const [input, setInput] = useState('Hello, Trellis Tools!')
  const results = useMemo(
    () => CASES.map((item) => ({ ...item, value: convertCase(input, item.id) })),
    [input],
  )

  return (
    <ToolPage name={meta.name} description={meta.description}>
      <div>
        <div className="mb-1.5 flex items-center justify-between gap-3">
          <label htmlFor="case-converter-input" className="text-sm font-medium text-ink dark:text-dark-ink">
            Text to convert
          </label>
          <button
            type="button"
            onClick={() => setInput('')}
            disabled={!input}
            className="text-xs text-pine-600 hover:underline disabled:cursor-not-allowed disabled:opacity-50 dark:text-pine-300"
          >
            Clear
          </button>
        </div>
        <textarea
          id="case-converter-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          rows={5}
          placeholder="Type or paste text…"
          className="w-full resize-y rounded-md border border-line bg-paper-raised p-3 font-mono text-sm text-ink outline-none ring-pine-500 focus:ring-2 dark:border-dark-line dark:bg-dark-surface dark:text-dark-ink"
        />
      </div>

      <section aria-labelledby="case-converter-results-heading">
        <h2 id="case-converter-results-heading" className="mb-2 text-sm font-medium text-ink dark:text-dark-ink">
          Converted text
        </h2>
        <div className="divide-y divide-line overflow-hidden rounded-md border border-line dark:divide-dark-line dark:border-dark-line">
          {results.map(({ id, label, value }) => (
            <div key={id} className="flex flex-col gap-2 bg-paper-raised p-3 sm:flex-row sm:items-center sm:justify-between dark:bg-dark-surface">
              <div className="min-w-0 flex-1">
                <p className="mb-1 text-xs font-medium text-ink-soft dark:text-dark-ink-soft">{label}</p>
                <p className="break-words font-mono text-sm text-ink dark:text-dark-ink">
                  {value || '—'}
                </p>
              </div>
              <CopyButton getText={() => value} label={`Copy ${label}`} />
            </div>
          ))}
        </div>
      </section>
    </ToolPage>
  )
}
