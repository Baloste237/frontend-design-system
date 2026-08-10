import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@design-system/react';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    variant: 'primary',
    children: 'Bouton Principal',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Bouton Secondaire',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Bouton Outline',
  },
};

export const Disabled: Story = {
  args: {
    variant: 'primary',
    disabled: true,
    children: 'Bouton Désactivé',
  },
};
