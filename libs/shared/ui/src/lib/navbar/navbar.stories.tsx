import type { Meta, StoryObj } from '@storybook/nextjs';
import { Navbar } from './navbar';

const meta: Meta<typeof Navbar> = {
  component: Navbar,
  title: 'Navbar',
};
export default meta;

export const Primary: StoryObj<typeof Navbar> = {};
