import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { ConfigProvider } from 'antd'
import App from './App'
import { store } from './store'

test('renders the application shell', async () => {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root = createRoot(container)

  await act(async () => {
    root.render(
      <Provider store={store}>
        <ConfigProvider>
          <App />
        </ConfigProvider>
      </Provider>,
    )
  })

  expect(container.textContent).toContain('Fortify your')
  expect(container.querySelector('a[href="/contact"]')).not.toBeNull()
  await act(async () => {
    root.unmount()
  })
})
