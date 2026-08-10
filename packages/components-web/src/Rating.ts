export class DSRating extends HTMLElement {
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

    this.shadow.innerHTML = `
      <style>
        :host {
          display: inline-block;
        }
        .container {
          padding: 12px 16px;
          border-radius: 8px;
          font-family: system-ui, sans-serif;
          font-size: 16px;
          background-color: ${variant === 'primary' ? '#E3F2FD' : '#FAFAFA'};
          border: 1px solid ${variant === 'primary' ? '#007ACC' : '#EEEEEE'};
          color: ${variant === 'primary' ? '#007ACC' : '#121212'};
        }
      </style>
      <div class="container">
        <slot>Rating</slot>
      </div>
    `;
  }
}

if (!customElements.get('ds-rating')) {
  customElements.define('ds-rating', DSRating);
}
