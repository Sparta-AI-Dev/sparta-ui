export const siteBase = typeof window !== 'undefined' && window.location.pathname.startsWith('/sparta-ui')
  ? '/sparta-ui/'
  : '/'
