import type { Meta, StoryObj } from '@storybook/react';
import { Tooltip, Button } from '@design-system/react';

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Top: Story = {
  args: {
    content: 'Ceci est une infobulle en haut',
    position: 'top',
    children: <Button>Survolez-moi (Top)</Button>,
  },
};

export const Bottom: Story = {
  args: {
    content: 'Ceci est une infobulle en bas',
    position: 'bottom',
    children: <Button variant="secondary">Survolez-moi (Bottom)</Button>,
  },
};

export const Left: Story = {
  args: {
    content: 'Infobulle à gauche',
    position: 'left',
    children: <Button variant="outline">Survolez-moi (Left)</Button>,
  },
};

export const Right: Story = {
  args: {
    content: 'Infobulle à droite',
    position: 'right',
    children: <Button>Survolez-moi (Right)</Button>,
  },
};
