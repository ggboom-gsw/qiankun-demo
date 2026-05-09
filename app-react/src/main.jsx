import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './app.css'
import { renderWithQiankun, qiankunWindow } from 'vite-plugin-qiankun/dist/helper'

let root = null

function render(props) {
  const { container } = props
  const rootElement = container ? container.querySelector('#root') : document.getElementById('root')
  root = createRoot(rootElement)
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  )
}

if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  render({})
}

renderWithQiankun({
  bootstrap() {
    console.log('react-sub bootstrap')
  },
  mount(props) {
    console.log('react-sub mount')
    render(props)
  },
  unmount() {
    console.log('react-sub unmount')
    if (root) {
      root.unmount()
      root = null
    }
  },
  update(props) {
    console.log('react-sub update', props)
  }
})