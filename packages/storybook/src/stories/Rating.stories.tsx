import type { Meta, StoryObj } from '@storybook/react';
import { Rating } from '@design-system/react';

const meta: Meta<typeof Rating> = {
  title: 'Components/Rating',
  component: Rating,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'primary'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Rating>;

export const Default: Story = {
  args: {
    variant: 'default',
    children: 'Composant Rating par défaut',
  },
};

export const Primary: Story = {
  args: {
    variant: 'primary',
    children: 'Composant Rating principal',
  },
};
