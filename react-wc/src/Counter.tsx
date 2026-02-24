import { useState } from 'react'
import PropTypes from 'prop-types'

export interface CounterProps {
  initialCount?: number
  step?: number
  title?: string
}

export function Counter({ initialCount = 0, step = 1, title = 'React Counter' }: CounterProps) {
  const numInitial = Number(initialCount) || 0
  const numStep = Number(step) || 1
  const [count, setCount] = useState(numInitial)

  return (
    <div
      style={{
        padding: '1rem',
        border: '2px solid #42b883',
        borderRadius: '8px',
        fontFamily: 'system-ui, sans-serif',
        maxWidth: '320px',
      }}
    >
      <h3 style={{ margin: '0 0 0.75rem', color: '#42b883' }}>{title}</h3>
      <p style={{ margin: '0 0 1rem', fontSize: '1.5rem' }}>
        Count: <strong>{count}</strong>
      </p>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button
          type="button"
          onClick={() => setCount((c) => c - numStep)}
          style={{
            padding: '0.5rem 1rem',
            fontSize: '1rem',
            cursor: 'pointer',
            backgroundColor: '#42b883',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
          }}
        >
          − {numStep}
        </button>
        <button
          type="button"
          onClick={() => setCount((c) => c + numStep)}
          style={{
            padding: '0.5rem 1rem',
            fontSize: '1rem',
            cursor: 'pointer',
            backgroundColor: '#42b883',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
          }}
        >
          + {numStep}
        </button>
      </div>
      <p style={{ margin: '0.75rem 0 0', fontSize: '0.75rem', color: '#666' }}>
        (React 组件 → Web Component)
      </p>
    </div>
  )
}

Counter.propTypes = {
  initialCount: PropTypes.number,
  step: PropTypes.number,
  title: PropTypes.string,
}
