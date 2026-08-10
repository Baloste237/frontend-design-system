export class DSInput extends HTMLElement {
  private shadow: ShadowRoot;

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: 'open' });
  }

  static get observedAttributes() {
    return ['placeholder', 'type', 'disabled', 'value'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const placeholder = this.getAttribute('placeholder') || '';
    const type = this.getAttribute('type') || 'text';
    const disabled = this.hasAttribute('disabled');
    const value = this.getAttribute('value') || '';

    this.shadow.innerHTML = `
      <style>
        :host {
          display: block;
          width: 100%;
        }
        input {
          width: 100%;
          padding: 12px 16px;
          font-size: 16px;
          font-family: system-ui, sans-serif;
          border-radius: 8px;
          border: 1px solid #E0E0E0;
          box-sizing: border-box;
          outline: none;
          transition: border-color 0.2s ease;
        }
        input:focus {
          border-color: #007ACC;
        }
        input:disabled {
          background-color: #F5F5F5;
          cursor: not-allowed;
        }
      </style>
      <input type="${type}" placeholder="${placeholder}" value="${value}" ${disabled ? 'disabled' : ''} />
    `;
  }
}

if (!customElements.get('ds-input')) {
  customElements.define('ds-input', DSInput);
}
