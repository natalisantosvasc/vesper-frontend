import './OptionGroup.css'

// Grupo de botões em que só um fica marcado (idioma, "Nesse dia", assunto...).
function OptionGroup({ label, options, value, onChange }) {
  return (
    <div className="option-group" role="group" aria-label={label}>
      <span className="option-group__label">{label}</span>
      {options.map((item) => (
        <button
          key={item.value}
          type="button"
          aria-pressed={value === item.value}
          className={
            value === item.value
              ? 'option-group__button option-group__button_active'
              : 'option-group__button'
          }
          onClick={() => onChange(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}

export default OptionGroup
