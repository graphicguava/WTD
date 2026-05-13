import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'

import { Checkbox } from '../components/atoms/Checkbox'

const meta = {
  title: 'Atoms/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div className="bg-white p-8">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    showLabel: { control: 'boolean' },
    label: { control: 'text' },
  },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  args: {
    label: 'Text',
    checked: false,
    disabled: false,
    showLabel: true,
  },
  render: function PlaygroundRender(args) {
    const [, updateArgs] = useArgs()
    return (
      <Checkbox
        label={args.label}
        showLabel={args.showLabel}
        disabled={args.disabled}
        checked={args.checked}
        onChange={(e) => updateArgs({ checked: e.target.checked })}
      />
    )
  },
}
