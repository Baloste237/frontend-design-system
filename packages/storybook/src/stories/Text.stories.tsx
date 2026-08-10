import type { Meta, StoryObj } from '@storybook/react';
import { Text } from '@design-system/react';

const meta: Meta<typeof Text> = {
  title: 'Components/Text',
  component: Text,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Text>;

export const Body: Story = {
  args: {
    variant: 'body',
    children: 'Texte principal (Body). Parfait pour les paragraphes standards.',
  },
};

export const BodySmall: Story = {
  args: {
    variant: 'body-small',
    children: 'Texte secondaire (Body Small). Utilisé pour les informations de second niveau.',
  },
};

export const Caption: Story = {
  args: {
    variant: 'caption',
    children: 'Légende (Caption). Utilisé pour les annotations ou pieds d’image.',
  },
};
