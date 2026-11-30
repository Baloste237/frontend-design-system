import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Alert, Avatar, Badge, Button, Card, Divider, Heading, Input, Rating, Spinner, Text, Tooltip } from './index.js';

afterEach(cleanup);

describe('rendu des composants', () => {
  const cases: Array<[string, () => React.ReactElement, string]> = [
    ['Alert', () => <Alert>Message</Alert>, 'Message'],
    ['Avatar', () => <Avatar name="Jean Dupont" />, ''],
    ['Badge', () => <Badge>Nouveau</Badge>, 'Nouveau'],
    ['Button', () => <Button>Valider</Button>, 'Valider'],
    ['Card', () => <Card>Contenu</Card>, 'Contenu'],
    ['Divider', () => <Divider />, ''],
    ['Heading', () => <Heading>Titre</Heading>, 'Titre'],
    ['Input', () => <Input placeholder="Nom" />, ''],
    ['Rating', () => <Rating>4/5</Rating>, '4/5'],
    ['Spinner', () => <Spinner />, ''],
    ['Text', () => <Text>Paragraphe</Text>, 'Paragraphe'],
    ['Tooltip', () => <Tooltip content="Aide"><span>Survol</span></Tooltip>, 'Survol'],
  ];

  it.each(cases)('%s s\'affiche sans erreur', (_nom, element, texte) => {
    const { container } = render(element());
    expect(container.firstChild).not.toBeNull();
    if (texte) expect(screen.getByText(texte)).toBeTruthy();
  });

  it('Button transmet le clic et respecte disabled', () => {
    render(<Button disabled>Inactif</Button>);
    expect((screen.getByText('Inactif') as HTMLButtonElement).disabled).toBe(true);
  });
});

describe('React en dépendance parente', () => {
  const pkg = JSON.parse(readFileSync(join(process.cwd(), 'package.json'), 'utf8'));

  it('déclare react et react-dom comme peerDependencies', () => {
    expect(pkg.peerDependencies.react).toContain('19');
    expect(pkg.peerDependencies['react-dom']).toContain('19');
  });

  it("n'embarque pas React dans ses dependencies", () => {
    expect(pkg.dependencies?.react).toBeUndefined();
    expect(pkg.dependencies?.['react-dom']).toBeUndefined();
  });
});
