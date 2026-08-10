const fs = require('fs');
const path = require('path');

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function camelToKebab(str) {
  return str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

function scaffoldComponent(componentName) {
  if (!componentName) {
    console.error('❌ Error: Please specify a component name.');
    console.log('Usage: node scaffold.js <ComponentName>');
    process.exit(1);
  }

  const name = capitalize(componentName);
  const kebabName = camelToKebab(name);
  const rootDir = path.join(__dirname, '../..');

  console.log(`\n🚀 Scaffolding new component: ${name} (ds-${kebabName})...\n`);

  // 1. React Component (.tsx)
  const reactDir = path.join(rootDir, 'components-react/src');
  const reactTsxPath = path.join(reactDir, `${name}.tsx`);
  const reactCssPath = path.join(reactDir, `${name}.module.css`);

  const reactTsxContent = `import React from 'react';
import styles from './${name}.module.css';

export interface ${name}Props extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'primary';
  children?: React.ReactNode;
}

export const ${name}: React.FC<${name}Props> = ({
  variant = 'default',
  children,
  className,
  ...props
}) => {
  const classNames = [
    styles.container,
    styles[variant],
    className || ''
  ].filter(Boolean).join(' ');

  return (
    <div className={classNames} {...props}>
      {children || '${name} Component'}
    </div>
  );
};

export default ${name};
`;

  const reactCssContent = `.container {
  display: inline-flex;
  align-items: center;
  padding: 12px 16px;
  border-radius: 8px;
  font-family: inherit;
  font-size: 16px;
  background-color: #FAFAFA;
  border: 1px solid #EEEEEE;
  color: #121212;
}

.primary {
  background-color: #E3F2FD;
  border-color: #007ACC;
  color: #007ACC;
}
`;

  fs.mkdirSync(reactDir, { recursive: true });
  fs.writeFileSync(reactTsxPath, reactTsxContent);
  fs.writeFileSync(reactCssPath, reactCssContent);
  console.log(`✅ React Component: packages/components-react/src/${name}.tsx`);
  console.log(`✅ React Styles: packages/components-react/src/${name}.module.css`);

  // Update React index.ts
  const reactIndexPath = path.join(reactDir, 'index.ts');
  let reactIndex = fs.readFileSync(reactIndexPath, 'utf8');
  const exportLine = `export * from './${name}.js';\n`;
  if (!reactIndex.includes(`./${name}.js`)) {
    reactIndex += exportLine;
    fs.writeFileSync(reactIndexPath, reactIndex);
    console.log(`✅ Updated React Exports: packages/components-react/src/index.ts`);
  }

  // 2. Web Component (.ts)
  const webDir = path.join(rootDir, 'components-web/src');
  const webTsPath = path.join(webDir, `${name}.ts`);

  const webTsContent = `export class DS${name} extends HTMLElement {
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

    this.shadow.innerHTML = \`
      <style>
        :host {
          display: inline-block;
        }
        .container {
          padding: 12px 16px;
          border-radius: 8px;
          font-family: system-ui, sans-serif;
          font-size: 16px;
          background-color: \${variant === 'primary' ? '#E3F2FD' : '#FAFAFA'};
          border: 1px solid \${variant === 'primary' ? '#007ACC' : '#EEEEEE'};
          color: \${variant === 'primary' ? '#007ACC' : '#121212'};
        }
      </style>
      <div class="container">
        <slot>${name}</slot>
      </div>
    \`;
  }
}

if (!customElements.get('ds-${kebabName}')) {
  customElements.define('ds-${kebabName}', DS${name});
}
`;

  fs.mkdirSync(webDir, { recursive: true });
  fs.writeFileSync(webTsPath, webTsContent);
  console.log(`✅ Web Component: packages/components-web/src/${name}.ts (<ds-${kebabName}>)`);

  // Update Web index.ts
  const webIndexPath = path.join(webDir, 'index.ts');
  let webIndex = fs.readFileSync(webIndexPath, 'utf8');
  const webExportLine = `export * from './${name}.js';\n`;
  if (!webIndex.includes(`./${name}.js`)) {
    webIndex += webExportLine;
    fs.writeFileSync(webIndexPath, webIndex);
    console.log(`✅ Updated Web Exports: packages/components-web/src/index.ts`);
  }

  // 3. Storybook Story (.stories.tsx)
  const storyDir = path.join(rootDir, 'storybook/src/stories');
  const storyPath = path.join(storyDir, `${name}.stories.tsx`);

  const storyContent = `import type { Meta, StoryObj } from '@storybook/react';
import { ${name} } from '@design-system/react';

const meta: Meta<typeof ${name}> = {
  title: 'Components/${name}',
  component: ${name},
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'primary'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof ${name}>;

export const Default: Story = {
  args: {
    variant: 'default',
    children: 'Composant ${name} par défaut',
  },
};

export const Primary: Story = {
  args: {
    variant: 'primary',
    children: 'Composant ${name} principal',
  },
};
`;

  fs.mkdirSync(storyDir, { recursive: true });
  fs.writeFileSync(storyPath, storyContent);
  console.log(`✅ Storybook Story: packages/storybook/src/stories/${name}.stories.tsx`);

  console.log(`\n🎉 Component ${name} successfully scaffolded across React, Web Components, and Storybook!\n`);
}

// CLI entry point
if (require.main === module) {
  const componentName = process.argv[2];
  scaffoldComponent(componentName);
}

module.exports = scaffoldComponent;
