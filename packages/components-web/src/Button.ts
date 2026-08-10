export class DSButton extends HTMLElement {
  private shadow: ShadowRoot;

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: 'open' });
  }

  static get observedAttributes() {
    return ['variant', 'disabled'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const variant = this.getAttribute('variant') || 'primary';
    const disabled = this.hasAttribute('disabled');

    const bgColor = variant === 'secondary' ? '#6F42C1' : '#007ACC';
    const hoverBgColor = variant === 'secondary' ? '#553098' : '#005A9E';

    this.shadow.innerHTML = `
      <style>
        :host {
          display: inline-block;
        }
        button {
          font-family: system-ui, sans-serif;
          font-size: 16px;
          font-weight: 600;
          padding: 12px 24px;
          border-radius: 8px;
          border: none;
          background-color: ${bgColor};
          color: #ffffff;
          cursor: ${disabled ? 'not-allowed' : 'pointer'};
          opacity: ${disabled ? '0.5' : '1'};
          transition: background-color 0.2s ease;
        }
        button:hover:not(:disabled) {
          background-color: ${hoverBgColor};
        }
      </style>
      <button ${disabled ? 'disabled' : ''}>
        <slot></slot>
      </button>
    `;
  }
}

if (!customElements.get('ds-button')) {
  customElements.define('ds-button', DSButton);
}
