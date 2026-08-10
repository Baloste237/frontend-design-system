import type { Meta, StoryObj } from '@storybook/react';
import { Card, Button } from '@design-system/react';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    title: 'Titre de la Carte',
    children: 'Ceci est le contenu principal de la carte avec du texte descriptif.',
  },
};

export const WithFooter: Story = {
  args: {
    title: 'Carte avec Actions',
    children: 'Contenu explicatif avant les boutons d’action.',
    footer: (
      <>
        <Button variant="outline" size="sm">Annuler</Button>
        <Button variant="primary" size="sm">Valider</Button>
      </>
    ),
  },
};

export const Hoverable: Story = {
  args: {
    title: 'Carte Interactive',
    hoverable: true,
    children: 'Passez la souris sur cette carte pour voir un effet de survol.',
  },
};
