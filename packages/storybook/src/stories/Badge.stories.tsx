import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from '@design-system/react';

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: {
    variant: 'default',
    children: 'Par défaut',
  },
};

export const Success: Story = {
  args: {
    variant: 'success',
    children: 'Actif',
  },
};

export const Warning: Story = {
  args: {
    variant: 'warning',
    children: 'En attente',
  },
};

export const Danger: Story = {
  args: {
    variant: 'danger',
    children: 'Inactif',
  },
};
