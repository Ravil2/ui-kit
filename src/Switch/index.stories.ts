import type { Meta, StoryObj } from '@storybook/react'
import { Switch } from '.'

const meta: Meta<typeof Switch> = {
  component: Switch,
  tags: ['autodocs'],
}

export default meta

type Story = StoryObj<typeof Switch>

export const Default: Story = {
  args: {
    size: 'default',
  },
}
