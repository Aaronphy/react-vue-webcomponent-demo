import React from 'react'
import ReactDOM from 'react-dom/client'
import reactToWebComponent from 'react-to-webcomponent'
import { Counter } from './Counter'

const ReactCounterWC = reactToWebComponent(Counter, React, ReactDOM, {
  shadow: false,
  dashStyleAttributes: true,
})

customElements.define('react-counter', ReactCounterWC)

export { Counter, ReactCounterWC }
