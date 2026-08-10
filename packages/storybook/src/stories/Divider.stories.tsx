import type { Meta, StoryObj } from '@storybook/react';
import { Divider } from '@design-system/react';

const meta: Meta<typeof Divider> = {
  title: 'Components/Divider',
  component: Divider,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Divider>;

export const Horizontal: Story = {
  args: {
    orientation: 'horizontal',
  },
};

export const Vertical: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', height: '40px' }}>
      <span>Gauche</span>
      <Divider orientation="vertical" />
      <span>Droite</span>
    </div>
  ),
};
