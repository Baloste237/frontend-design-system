export class DSAlert extends HTMLElement {
  private shadow: ShadowRoot;

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: 'open' });
  }

  static get observedAttributes() {
    return ['variant'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const variant = this.getAttribute('variant') || 'info';

    const stylesMap: Record<string, { bg: string; color: string; border: string }> = {
      info: { bg: '#E0F7FA', color: '#007ACC', border: '#B2EBF2' },
      success: { bg: '#E8F5E9', color: '#28A745', border: '#C8E6C9' },
      warning: { bg: '#FFF8E1', color: '#B78103', border: '#FFECB3' },
      danger: { bg: '#FFEBEE', color: '#DC3545', border: '#FFCDD2' }
    };

    const cur = stylesMap[variant] || stylesMap.info;

    this.shadow.innerHTML = `
      <style>
        :host {
          display: block;
        }
        .alert {
          padding: 12px 16px;
          border-radius: 8px;
          font-size: 14px;
          font-family: system-ui, sans-serif;
          background-color: ${cur.bg};
          color: ${cur.color};
          border: 1px solid ${cur.border};
        }
      </style>
      <div class="alert">
        <slot></slot>
      </div>
    `;
  }
}

if (!customElements.get('ds-alert')) {
  customElements.define('ds-alert', DSAlert);
}
