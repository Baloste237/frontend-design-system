import type { Meta, StoryObj } from '@storybook/react';
import { Alert } from '@design-system/react';

const meta: Meta<typeof Alert> = {
  title: 'Components/Alert',
  component: Alert,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Info: Story = {
  args: {
    variant: 'info',
    children: 'Information : Une mise à jour est disponible.',
  },
};

export const Success: Story = {
  args: {
    variant: 'success',
    children: 'Succès : Vos modifications ont bien été enregistrées.',
  },
};

export const Warning: Story = {
  args: {
    variant: 'warning',
    children: 'Attention : Votre session expire bientôt.',
  },
};

export const Danger: Story = {
  args: {
    variant: 'danger',
    dismissible: true,
    children: 'Erreur : Impossible de contacter le serveur.',
  },
};
