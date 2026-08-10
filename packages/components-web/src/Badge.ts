export class DSBadge extends HTMLElement {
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
    const variant = this.getAttribute('variant') || 'default';

    const colors: Record<string, { bg: string; color: string }> = {
      default: { bg: '#EEEEEE', color: '#424242' },
      success: { bg: '#E8F5E9', color: '#28A745' },
      warning: { bg: '#FFF8E1', color: '#B78103' },
      danger: { bg: '#FFEBEE', color: '#DC3545' }
    };

    const currentStyle = colors[variant] || colors.default;

    this.shadow.innerHTML = `
      <style>
        :host {
          display: inline-block;
        }
        .badge {
          display: inline-flex;
          align-items: center;
          padding: 4px 10px;
          border-radius: 9999px;
          font-size: 12px;
          font-weight: 600;
          font-family: system-ui, sans-serif;
          background-color: ${currentStyle.bg};
          color: ${currentStyle.color};
        }
      </style>
      <span class="badge">
        <slot></slot>
      </span>
    `;
  }
}

if (!customElements.get('ds-badge')) {
  customElements.define('ds-badge', DSBadge);
}
