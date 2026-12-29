import type { Parameter, ParameterValue } from '../catalog.ts'
import { element } from '../dom.ts'
import { translate } from '../i18n.ts'
import { groupParameters, limitNumber, type ParameterValues } from './parameters.ts'

type OnChange = (value: ParameterValue) => void

/** Builds the form for a model and writes every change into `values`. */
export function customizer(
  parameters: Parameter[],
  values: ParameterValues,
  onChange: () => void,
): HTMLElement[] {
  return [...groupParameters(parameters).values()].map((members) =>
    element(
      'fieldset',
      {},
      element('legend', {}, members[0] ? translate(members[0].group) : ''),
      ...members.map((parameter) =>
        field(parameter, values[parameter.name] ?? parameter.initial, (value) => {
          values[parameter.name] = value
          onChange()
        }),
      ),
    ),
  )
}

function field(parameter: Parameter, value: ParameterValue, onChange: OnChange): HTMLElement {
  return element(
    'label',
    { class: 'field' },
    element('span', { class: 'caption' }, translate(parameter.caption)),
    control(parameter, value, onChange),
    element('code', {}, parameter.name),
  )
}

function control(parameter: Parameter, value: ParameterValue, onChange: OnChange): HTMLElement {
  if (parameter.options) return choice(parameter, value, onChange)
  if (Array.isArray(value)) return numberList(parameter, value, onChange)
  if (typeof value === 'boolean') return checkbox(value, onChange)
  if (typeof value === 'number') return numberField(parameter, value, onChange)
  return textField(parameter, value, onChange)
}

function choice({ options = [] }: Parameter, value: ParameterValue, onChange: OnChange) {
  const select = element('select', {}, ...options.map(({ name }) => element('option', {}, name)))
  select.selectedIndex = options.findIndex((option) => option.value === value)
  select.addEventListener('change', () => {
    const selected = options[select.selectedIndex]
    if (selected) onChange(selected.value)
  })
  return select
}

function checkbox(value: boolean, onChange: OnChange) {
  const input = element('input', { type: 'checkbox', checked: value })
  input.addEventListener('change', () => onChange(input.checked))
  return input
}

function textField({ maxLength }: Parameter, value: string, onChange: OnChange) {
  const input = element('input', { type: 'text', ...(maxLength && { maxlength: `${maxLength}` }) })
  input.value = value
  input.addEventListener('input', () => onChange(input.value))
  return input
}

/** A slider if the range is known, always with an input for exact values. */
function numberField(parameter: Parameter, value: number, onChange: OnChange) {
  const { min, max, step, caption } = parameter
  const range = {
    ...(min !== undefined && { min: `${min}` }),
    ...(max !== undefined && { max: `${max}` }),
    step: `${step ?? 'any'}`,
  }
  const input = element('input', { type: 'number', ...range })
  input.value = `${value}`
  if (min === undefined || max === undefined) {
    input.addEventListener('change', () => onChange(limitNumber(input.valueAsNumber, parameter)))
    return input
  }

  const slider = element('input', { type: 'range', 'aria-label': translate(caption), ...range })
  slider.value = `${value}`
  slider.addEventListener('input', () => {
    input.value = slider.value
    onChange(slider.valueAsNumber)
  })
  input.addEventListener('change', () => {
    const limited = limitNumber(input.valueAsNumber, parameter)
    input.value = slider.value = `${limited}`
    onChange(limited)
  })
  return element('span', { class: 'slider' }, slider, input)
}

function numberList(parameter: Parameter, value: number[], onChange: OnChange) {
  const inputs = value.map((entry, index) => {
    const input = element('input', {
      type: 'number',
      step: `${parameter.step ?? 'any'}`,
      'aria-label': `${parameter.name}[${index}]`,
    })
    input.value = `${entry}`
    return input
  })
  const readAll = () => inputs.map((input) => Number(input.value) || 0)
  for (const input of inputs) input.addEventListener('change', () => onChange(readAll()))
  return element('span', { class: 'list' }, ...inputs)
}
