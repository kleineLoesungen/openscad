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

/** Groups by the English name, which is unique within a file. */
export function groupParameters(parameters: Parameter[]): Map<string, Parameter[]> {
  const groups = new Map<string, Parameter[]>()
  for (const parameter of parameters) {
    const group = groups.get(parameter.group.en) ?? []
    groups.set(parameter.group.en, [...group, parameter])
  }
  return groups
}

/** Number inputs can be empty or out of range while typing. */
export function limitNumber(input: number, { min, max, initial }: Parameter): number {
  if (!Number.isFinite(input)) return Number(initial)
  return Math.min(max ?? Infinity, Math.max(min ?? -Infinity, input))
}

/** Longer texts in a link are cut, unless the model sets its own limit. */
const MAX_TEXT_LENGTH = 200

/** Example: `point_count=8&bar_width=3`; values that were not changed are left out. */
export const toQuery = (parameters: Parameter[], values: ParameterValues): string =>
  new URLSearchParams(changedValues(parameters, values)).toString()

/** Reads the values of a shared link. Links can contain anything, so wrong values are replaced. */
export function readQuery(parameters: Parameter[], query: string): ParameterValues {
  const shared = new URLSearchParams(query)
  return Object.fromEntries(
    parameters.map((parameter) => {
      const text = shared.get(parameter.name)
      return [parameter.name, text === null ? parameter.initial : readValue(parameter, text)]
    }),
  )
}

function readValue(parameter: Parameter, text: string): ParameterValue {
  const { initial, options, maxLength } = parameter
  if (options) return options.find(({ value }) => String(value) === text)?.value ?? initial
  if (Array.isArray(initial)) {
    const numbers = text.split(',').map(Number.parseFloat)
    const isValid = numbers.length === initial.length && numbers.every(Number.isFinite)
    return isValid ? numbers : initial
  }
  if (typeof initial === 'number') return limitNumber(Number.parseFloat(text), parameter)
  if (typeof initial === 'boolean') return text === 'true'
  return text.slice(0, maxLength ?? MAX_TEXT_LENGTH)
}

const MAX_FILE_NAME_LENGTH = 100

/** Example: `star-point_count-8`, so that downloads with other values can be told apart. */
export const createFileName = (
  id: string,
  parameters: Parameter[],
  values: ParameterValues,
): string =>
  [id, ...changedValues(parameters, values).flat()]
    .join('-')
    .replace(/[^\p{L}\p{N}_.-]+/gu, '-')
    .slice(0, MAX_FILE_NAME_LENGTH)

const changedValues = (parameters: Parameter[], values: ParameterValues): [string, string][] =>
  parameters.flatMap(({ name, initial }): [string, string][] => {
    const value = String(values[name] ?? initial)
    return value === String(initial) ? [] : [[name, value]]
  })
