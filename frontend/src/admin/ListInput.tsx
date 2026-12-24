import { useState } from 'react'
import { Icon } from '../components/Icon'
import { FieldError, FieldList, type InputProps } from './FieldInput'
import { emptyValues, itemTitle, type FieldOf, type Values } from './schema'

export function ListInput({ field, value, onChange, path, errors, token }: InputProps<FieldOf<'list'>>) {
  const items = value as Values[]
  const [open, setOpen] = useState<number | null>(null)
  const [confirming, setConfirming] = useState<number | null>(null)

  function move(from: number, to: number) {
    const next = [...items]
    next.splice(to, 0, ...next.splice(from, 1))
    onChange(next)
    setConfirming(null)
    if (open === from) setOpen(to)
    else if (open === to) setOpen(from)
  }

  function remove(index: number) {
    onChange(items.filter((_, itemIndex) => itemIndex !== index))
    setConfirming(null)
    setOpen(null)
  }

  function add() {
    onChange([...items, emptyValues(field.fields)])
    setConfirming(null)
    setOpen(items.length)
  }

  return (
    <fieldset className="field list-input">
      <legend>
        {field.label} <small>{items.length} ta</small>
      </legend>
      {field.help && <p className="help">{field.help}</p>}
      <ol>
        {items.map((item, index) => {
          const itemPath = `${path}.${index}.`
          const wrong = Object.keys(errors).some((key) => key.startsWith(itemPath))
          const isOpen = open === index || wrong
          const title = itemTitle(field.fields, item) || `Yangi ${field.itemName}`
          return (
            <li key={index} className={wrong ? 'wrong' : undefined}>
              <div className="item-head">
                <button
                  type="button"
                  className="item-title"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(open === index ? null : index)}
                >
                  <Icon name="chevron" />
                  <span>{title}</span>
                </button>
                <button
                  type="button"
                  className="tool"
                  aria-label={`Yuqoriga: ${title}`}
                  disabled={index === 0}
                  onClick={() => move(index, index - 1)}
                >
                  <Icon name="up" />
                </button>
                <button
                  type="button"
                  className="tool"
                  aria-label={`Pastga: ${title}`}
                  disabled={index === items.length - 1}
                  onClick={() => move(index, index + 1)}
                >
                  <Icon name="arrowDown" />
                </button>
                <button
                  type="button"
                  className="tool"
                  aria-label={`O‘chirish: ${title}`}
                  onClick={() => setConfirming(index)}
                >
                  <Icon name="trash" />
                </button>
              </div>
              {confirming === index && (
                <div className="confirm">
                  <span>Shu {field.itemName} o‘chirilsinmi?</span>
                  <button type="button" className="btn danger small" onClick={() => remove(index)}>
                    Ha, o‘chirish
                  </button>
                  <button type="button" className="btn line small" onClick={() => setConfirming(null)}>
                    Yo‘q
                  </button>
                </div>
              )}
              {isOpen && (
                <div className="item-body">
                  <FieldList
                    fields={field.fields}
                    values={item}
                    onChange={(next) =>
                      onChange(items.map((current, itemIndex) => (itemIndex === index ? next : current)))
                    }
                    path={itemPath}
                    errors={errors}
                    token={token}
                  />
                </div>
              )}
            </li>
          )
        })}
      </ol>
      <FieldError text={errors[path]} />
      {items.length < field.max && (
        <button type="button" className="btn line small add" onClick={add}>
          <Icon name="plus" />
          <span>Yangi {field.itemName} qo‘shish</span>
        </button>
      )}
    </fieldset>
  )
}
