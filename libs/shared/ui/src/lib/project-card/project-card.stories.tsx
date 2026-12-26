import type { Meta, StoryObj } from '@storybook/nextjs';
import { ProjectCard } from './project-card';

const meta: Meta<typeof ProjectCard> = {
  component: ProjectCard,
  title: 'ProjectCard',
};
export default meta;

export const Primary: StoryObj<typeof ProjectCard> = {
  args: {
    title: 'Im a card',
    url: 'https://google.com',
  },
};
