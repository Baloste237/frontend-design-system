import type { Meta, StoryObj } from '@storybook/react';
import { Heading } from '@design-system/react';

const meta: Meta<typeof Heading> = {
  title: 'Components/Heading',
  component: Heading,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Heading>;

export const Heading1: Story = {
  args: {
    level: 1,
    children: 'Titre de niveau 1 (H1)',
  },
};

export const Heading2: Story = {
  args: {
    level: 2,
    children: 'Titre de niveau 2 (H2)',
  },
};

export const Heading3: Story = {
  args: {
    level: 3,
    children: 'Titre de niveau 3 (H3)',
  },
};
