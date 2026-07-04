import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null, info: null };
  }

  componentDidCatch(error, info) {
    this.setState({ error, info });
    // also log
    console.error('ErrorBoundary caught', error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{ padding: 24 }}>
          <h2 style={{ color: 'var(--danger, #b91c1c)' }}>Something went wrong</h2>
          <pre style={{ whiteSpace: 'pre-wrap', color: 'var(--text)', background: 'rgba(0,0,0,0.03)', padding: 12 }}>{String(this.state.error && this.state.error.toString())}</pre>
          <details style={{ whiteSpace: 'pre-wrap' }}>
            {this.state.info && this.state.info.componentStack}
          </details>
        </div>
      );
    }
    return this.props.children;
  }
}
