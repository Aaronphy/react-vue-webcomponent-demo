declare module 'react-to-webcomponent' {
  import type { ComponentType } from 'react'
  function reactToWebComponent(
    ReactComponent: ComponentType<any>,
    React: unknown,
    ReactDOM: unknown,
    options?: { shadow?: boolean; props?: Record<string, unknown>; dashStyleAttributes?: boolean }
  ): CustomElementConstructor
  export default reactToWebComponent
}
