import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from '@design-system/react';

const meta: Meta<typeof Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    status: {
      control: 'select',
      options: ['online', 'offline', 'busy', 'away'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const WithInitials: Story = {
  args: {
    name: 'Jean Dupont',
    size: 'md',
    status: 'online',
  },
};

export const WithImage: Story = {
  args: {
    src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    alt: 'Photo de profil',
    size: 'md',
    status: 'online',
  },
};

export const OfflineStatus: Story = {
  args: {
    name: 'Alice Martin',
    size: 'md',
    status: 'offline',
  },
};

export const BusyStatus: Story = {
  args: {
    name: 'Marc Vasseur',
    size: 'lg',
    status: 'busy',
  },
};
