/*
 * Reusable wrapper for one form control: label, optional hint and error message.
 * Pass the same `id` to the input inside, and use `describedBy()` to link the
 * hint and error to it so screen readers read them out (see utils/describedBy.js).
 */
function FormField({ id, label, required = false, hint, error, className = '', children }) {
  return (
    <div className={`field ${className}`.trim()}>
      <label htmlFor={id}>
        {label}
        {/* The input's `required` attribute already tells screen readers; the star is visual */}
        {required && (
          <span className="required-mark" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="field-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField
