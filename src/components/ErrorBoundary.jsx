import { Component } from 'react'

// لو أي قسم وقع، بدل الصفحة الفاضية بتظهر رسالة وزرار إعادة تحميل
export default class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error, info) {
    console.error('UI crashed:', error, info?.componentStack)
  }

  render() {
    if (!this.state.failed) return this.props.children
    const ar = document.documentElement.lang !== 'en'
    return (
      <div
        role="alert"
        dir={ar ? 'rtl' : 'ltr'}
        style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '2rem', textAlign: 'center', background: 'var(--bg, #eef1ec)', color: 'var(--fg, #11121c)' }}
      >
        <div style={{ display: 'grid', gap: '1rem', justifyItems: 'center' }}>
          <h1 style={{ fontSize: '1.6rem', margin: 0 }}>{ar ? 'حصلت مشكلة غير متوقعة' : 'Something went wrong'}</h1>
          <p style={{ margin: 0, color: 'var(--mut, #55606c)' }}>
            {ar ? 'اعملي تحديث للصفحة وجرّبي تاني.' : 'Please reload the page and try again.'}
          </p>
          <button
            type="button"
            onClick={() => location.reload()}
            style={{ padding: '0.7rem 1.6rem', border: 0, borderRadius: 999, cursor: 'pointer', font: 'inherit', fontWeight: 600, background: 'var(--fg, #11121c)', color: 'var(--bg, #eef1ec)' }}
          >
            {ar ? 'تحديث الصفحة' : 'Reload'}
          </button>
        </div>
      </div>
    )
  }
}