import type { Parameter, ParameterValue } from '../catalog.ts'

export type ParameterValues = Record<string, ParameterValue>

export const initialValues = (parameters: Parameter[]): ParameterValues =>
  Object.fromEntries(parameters.map(({ name, initial }) => [name, initial]))

/**
 * Turns values into OpenSCAD definitions for the -D option.
 * JSON and OpenSCAD write numbers, booleans, strings and lists the same way.
 * Example: `{ width: 20, label: 'Hi' }` gives `['width=20', 'label="Hi"']`
 */
export const toDefinitions = (values: ParameterValues): string[] =>
  Object.entries(values).map(([name, value]) => `${name}=${JSON.stringify(value)}`)

export function groupParameters(parameters: Parameter[]): Map<string, Parameter[]> {
  const groups = new Map<string, Parameter[]>()
  for (const parameter of parameters) {
    const group = groups.get(parameter.group) ?? []
    groups.set(parameter.group, [...group, parameter])
  }
  return groups
}

/** Number inputs can be empty or out of range while typing. */
export function limitNumber(input: number, { min, max, initial }: Parameter): number {
  if (!Number.isFinite(input)) return Number(initial)
  return Math.min(max ?? Infinity, Math.max(min ?? -Infinity, input))
}
