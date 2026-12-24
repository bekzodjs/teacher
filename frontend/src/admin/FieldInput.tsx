import { useId } from 'react'
import type { FieldErrors } from '../api'
import { SubjectArt } from '../components/Art'
import { MethodScene } from '../components/MethodScene'
import { Icon } from '../components/Icon'
import { hasLogo, TechLogo } from '../components/TechLogo'
import { LANGS, type Lang } from '../i18n'
import { ListInput } from './ListInput'
import type { Field, FieldOf, Values } from './schema'
import { UploadButton } from './UploadButton'
import { SiteImage } from '../components/SiteImage'

const LANG_NAMES: Record<Lang, string> = { uz: 'O‘zbekcha', ru: 'Ruscha', en: 'Inglizcha' }

type Shared = { path: string; errors: FieldErrors; token: string }
export type InputProps<F extends Field = Field> = Shared & {
  field: F
  value: unknown
  onChange: (value: unknown) => void
}

export function FieldList({
  fields,
  values,
  onChange,
  path,
  ...shared
}: Shared & { fields: Field[]; values: Values; onChange: (values: Values) => void }) {
  return fields.map((field) => (
    <FieldInput
      key={field.key}
      {...shared}
      field={field}
      path={path + field.key}
      value={values[field.key]}
      onChange={(value) => onChange({ ...values, [field.key]: value })}
    />
  ))
}

function FieldInput(props: InputProps) {
  const { field, value, onChange, path, errors, token } = props
  switch (field.type) {
    case 'text':
      return (
        <div className="field">
          <TextInput
            label={field.label}
            help={field.help}
            max={field.max}
            value={value as string}
            error={errors[path]}
            onChange={onChange}
          />
        </div>
      )
    case 'translated': {
      const texts = value as Record<Lang, string>
      return (
        <fieldset className="field">
          <legend>{field.label}</legend>
          {field.help && <p className="help">{field.help}</p>}
          <div className="langs-row">
            {LANGS.map((lang) => (
              <TextInput
                key={lang}
                label={LANG_NAMES[lang]}
                max={field.max}
                long={field.long}
                value={texts[lang]}
                error={errors[`${path}.${lang}`]}
                onChange={(text) => onChange({ ...texts, [lang]: text })}
              />
            ))}
          </div>
        </fieldset>
      )
    }
    case 'number':
      return (
        <label className="field narrow">
          <span>{field.label}</span>
          <input
            type="number"
            step="any"
            min={field.min}
            max={field.max}
            aria-invalid={!!errors[path]}
            value={(value as number | null) ?? ''}
            onChange={(event) => onChange(event.target.value === '' ? null : Number(event.target.value))}
          />
          <FieldError text={errors[path]} />
        </label>
      )
    case 'boolean':
      return (
        <label className="field check">
          <input
            type="checkbox"
            checked={value as boolean}
            onChange={(event) => onChange(event.target.checked)}
          />
          <span>{field.label}</span>
        </label>
      )
    case 'choice':
      return <ChoiceInput {...props} field={field} />
    case 'image':
      return (
        <div className="field">
          <b className="field-label">{field.label}</b>
          {field.help && <p className="help">{field.help}</p>}
          <div className="image-input">
            {value ? <SiteImage sizes="200px" src={value as string} alt="" /> : <div className="no-image">Rasm yo‘q</div>}
            <UploadButton
              kind="image"
              label={value ? 'Boshqa rasm' : 'Rasm yuklash'}
              token={token}
              onUploaded={onChange}
            />
            {!!value && !field.required && (
              <button type="button" className="btn line small" onClick={() => onChange('')}>
                Olib tashlash
              </button>
            )}
          </div>
          <FieldError text={errors[path]} />
        </div>
      )
    case 'link':
      return (
        <div className="field">
          <div className="link-input">
            <TextInput
              label={field.label}
              help={field.help}
              max={1000}
              placeholder="https://"
              value={value as string}
              error={errors[path]}
              onChange={onChange}
            />
            {field.pdf && (
              <UploadButton kind="pdf" label="PDF yuklash" token={token} onUploaded={onChange} />
            )}
          </div>
        </div>
      )
    case 'group':
      return (
        <fieldset className="field panel">
          <legend>{field.label}</legend>
          {field.help && <p className="help">{field.help}</p>}
          <FieldList
            fields={field.fields}
            values={value as Values}
            onChange={onChange}
            path={`${path}.`}
            errors={errors}
            token={token}
          />
        </fieldset>
      )
    case 'list':
      return <ListInput {...props} field={field} />
  }
}

function TextInput({
  label,
  help,
  max,
  long,
  placeholder,
  value,
  error,
  onChange,
}: {
  label: string
  help?: string
  max: number
  long?: boolean
  placeholder?: string
  value: string
  error?: string
  onChange: (value: string) => void
}) {
  const Tag = long ? 'textarea' : 'input'
  return (
    <label className="text-input">
      <span>
        {label}
        {value.length > max * 0.8 && (
          <small>
            {value.length}/{max}
          </small>
        )}
      </span>
      {help && <span className="help">{help}</span>}
      <Tag
        maxLength={max}
        placeholder={placeholder}
        aria-invalid={!!error}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <FieldError text={error} />
    </label>
  )
}

function ChoiceInput({ field, value, onChange }: InputProps<FieldOf<'choice'>>) {
  const name = useId()
  return (
    <fieldset className="field">
      <legend>{field.label}</legend>
      <div className={`choices ${field.preview}`}>
        {field.options.map((option) => (
          <label key={option}>
            <input
              type="radio"
              name={name}
              aria-label={option}
              checked={value === option}
              onChange={() => onChange(option)}
            />
            {field.preview === 'icon' ? (
              <Icon name={option} />
            ) : field.preview === 'method' ? (
              <MethodScene name={option} icon="book" />
            ) : hasLogo(option) ? (
              <TechLogo name={option} />
            ) : (
              <SubjectArt name={option} />
            )}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function FieldError({ text }: { text?: string }) {
  return text ? <span className="field-error">{text}</span> : null
}
