export class DSAvatar extends HTMLElement {
  private shadow: ShadowRoot;

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: 'open' });
  }

  static get observedAttributes() {
    return ['src', 'name', 'size', 'status'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const src = this.getAttribute('src');
    const name = this.getAttribute('name') || '';
    const size = this.getAttribute('size') || 'md';
    const status = this.getAttribute('status');

    const initials = name
      ? name.split(' ').map((p) => p[0]).join('').toUpperCase().slice(0, 2)
      : '?';

    const sizePx = size === 'sm' ? 32 : size === 'lg' ? 64 : 48;
    const fontSize = size === 'sm' ? 14 : size === 'lg' ? 24 : 18;
    const badgePx = size === 'sm' ? 10 : size === 'lg' ? 18 : 14;

    const statusColors: Record<string, string> = {
      online: '#28A745',
      offline: '#9E9E9E',
      busy: '#DC3545',
      away: '#FFC107',
    };

    const statusColor = status ? statusColors[status] || '#9E9E9E' : '';

    this.shadow.innerHTML = `
      <style>
        :host {
          display: inline-block;
        }
        .wrapper {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: ${sizePx}px;
          height: ${sizePx}px;
          border-radius: 50%;
          background-color: #EEEEEE;
          color: #616161;
          font-weight: 600;
          font-family: system-ui, sans-serif;
          font-size: ${fontSize}px;
        }
        img {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
        }
        .badge {
          position: absolute;
          bottom: 0;
          right: 0;
          width: ${badgePx}px;
          height: ${badgePx}px;
          border-radius: 50%;
          border: 2px solid #FFFFFF;
          background-color: ${statusColor};
        }
      </style>
      <div class="wrapper">
        ${src ? `<img src="${src}" alt="${name}" />` : `<span>${initials}</span>`}
        ${status ? `<span class="badge"></span>` : ''}
      </div>
    `;
  }
}

if (!customElements.get('ds-avatar')) {
  customElements.define('ds-avatar', DSAvatar);
}
