import type { Meta, StoryObj } from '@storybook/react';
import { Input } from '@design-system/react';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    placeholder: 'Saisissez votre texte...',
  },
};

export const WithLabel: Story = {
  args: {
    label: 'Adresse E-mail',
    placeholder: 'exemple@domaine.com',
    type: 'email',
  },
};

export const WithError: Story = {
  args: {
    label: 'Mot de passe',
    type: 'password',
    error: 'Le mot de passe doit contenir au moins 8 caractères.',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Champ Désactivé',
    placeholder: 'Non modifiable',
    disabled: true,
  },
};
