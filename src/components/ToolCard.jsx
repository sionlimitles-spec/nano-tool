import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ToolIcon from './ToolIcon.jsx'

export default function ToolCard({ tool, index, onUnavailable }) {
  const content = (
    <>
      <div className="tool-card__top">
        <div className={`tool-card__symbol tool-card__symbol--${tool.icon}`}>
          <ToolIcon name={tool.icon} />
        </div>
        <span className={`tool-card__status ${tool.available ? 'is-live' : ''}`}>
          <span className="status-dot" />{tool.badge}
        </span>
      </div>
      <div className="tool-card__copy">
        <h2>{tool.title}</h2>
        <p>{tool.description}</p>
      </div>
      {tool.available ? (
        <span className="tool-card__action">Buka tool <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 13 3M5 3h8v8" /></svg></span>
      ) : (
        <span className="tool-card__action tool-card__action--quiet">Lihat info <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 13 3M5 3h8v8" /></svg></span>
      )}
    </>
  )

  return (
    <motion.article
      className={`tool-card ${tool.available ? 'tool-card--featured' : ''}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, delay: Math.min(index * 0.035, 0.2) }}
      whileHover={{ y: -3 }}
    >
      {tool.available ? (
        <Link className="tool-card__link" to="/downloader" aria-label={`Buka ${tool.title}`}>
          {content}
        </Link>
      ) : (
        <button type="button" className="tool-card__link tool-card__link--button" onClick={() => onUnavailable(tool)}>
          {content}
        </button>
      )}
    </motion.article>
  )
}
