import { Checkbox } from './components/atoms/Checkbox'

export default function App() {
  return (
    <main className="flex min-h-screen flex-col gap-6 bg-white p-10">
      <h1 className="font-sans text-title text-foreground">WTD Design System</h1>
      <section className="flex flex-col gap-4" aria-label="Checkbox examples">
        <Checkbox label="Unchecked" />
        <Checkbox label="Checked" defaultChecked />
        <Checkbox label="Disabled" disabled />
        <Checkbox label="Disabled checked" disabled defaultChecked />
      </section>
    </main>
  )
}
