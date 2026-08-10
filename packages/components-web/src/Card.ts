export class DSCard extends HTMLElement {
  private shadow: ShadowRoot;

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.shadow.innerHTML = `
      <style>
        :host {
          display: block;
        }
        .card {
          background-color: #ffffff;
          border-radius: 12px;
          border: 1px solid #eeeeee;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          padding: 24px;
          font-family: system-ui, sans-serif;
        }
      </style>
      <div class="card">
        <slot></slot>
      </div>
    `;
  }
}

if (!customElements.get('ds-card')) {
  customElements.define('ds-card', DSCard);
}
