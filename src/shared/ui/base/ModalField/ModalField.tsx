import { useEffect, useId, useRef, useState } from 'react';

import EyeIcon from '@/assets/icons/eye.svg';
import NonEyeIcon from '@/assets/icons/non-eye.svg';

import style from './modalfield.module.scss';

export type ModalFieldStatus = 'default' | 'focus' | 'success' | 'error';

interface ModalFieldProps {
  id?: string;
  name?: string;
  type?: 'text' | 'email' | 'password' | 'tel';
  label: string;
  value: string;
  placeholder?: string;
  status?: ModalFieldStatus;
  hint?: string;
  hintTone?: 'default' | 'success' | 'error';
  showToggle?: boolean;
  isPasswordVisible?: boolean;
  autoComplete?: string;
  required?: boolean;
  disabled?: boolean;
  describedBy?: string;
  onToggleVisibility?: () => void;
  onChange: (value: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  isLast: boolean;
}

const ModalField = ({
  id,
  name,
  type = 'text',
  label,
  value,
  placeholder = '',
  status = 'default',
  hint,
  hintTone = 'default',
  showToggle = false,
  isPasswordVisible = false,
  autoComplete,
  required = false,
  disabled = false,
  describedBy,
  onToggleVisibility,
  onChange,
  onFocus,
  onBlur,
  isLast,
}: ModalFieldProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [autofillActive, setAutofillActive] = useState(false);

  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = `${inputId}-hint`;
  const descriptionIds = [hint && hintId, describedBy].filter(Boolean).join(' ');
  const inputType = type === 'password' ? (isPasswordVisible ? 'text' : 'password') : type;

  const isFloating = value.length > 0 || status === 'focus' || autofillActive;

  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;

    const handleInput = () => {
      const nv = input.value;
      if (nv) setAutofillActive(false);
      if (nv !== value) onChange(nv);
    };

    input.addEventListener('input', handleInput);
    return () => input.removeEventListener('input', handleInput);
  }, [value, onChange]);

  return (
    <div className={`${style.fieldGroup} ${isLast ? style.lastFieldGroup : ''}`}>
      <div
        className={`${style.inputWrapper} ${
          status === 'focus'
            ? style.focus
            : status === 'success'
              ? style.success
              : status === 'error'
                ? style.error
                : style.default
        }`}
      >
        <input
          ref={inputRef}
          id={inputId}
          name={name}
          type={inputType}
          className={style.input}
          autoComplete={autoComplete}
          required={required}
          disabled={disabled}
          aria-invalid={status === 'error'}
          aria-describedby={descriptionIds || undefined}
          placeholder={isFloating ? '' : placeholder}
          onAnimationStart={(e) => {
            if (e.animationName.includes('autofill')) {
              setAutofillActive(true);
            }
          }}
          onChange={(e) => {
            setAutofillActive(false);
            onChange(e.target.value);
          }}
          onFocus={onFocus}
          onBlur={onBlur}
        />

        <label
          htmlFor={inputId}
          className={`${style.floatingLabel} ${isFloating ? style.floating : ''} ${
            status === 'success' ? style.labelSuccess : status === 'error' ? style.labelError : ''
          }`}
        >
          {label}
          {required && !isFloating && (
            <span
              className={style.required}
              aria-hidden="true"
            >
              *
            </span>
          )}
        </label>

        {showToggle && (
          <button
            type="button"
            className={style.eyeButton}
            disabled={disabled}
            onClick={onToggleVisibility}
            aria-label={isPasswordVisible ? 'Скрыть пароль' : 'Показать пароль'}
          >
            <img
              src={isPasswordVisible ? EyeIcon : NonEyeIcon}
              alt=""
            />
          </button>
        )}
      </div>

      {hint && (
        <p
          id={hintId}
          className={`${style.hint} ${style.visible} ${
            hintTone === 'error' ? style.hintError : hintTone === 'success' ? style.hintSuccess : ''
          }`}
        >
          {hint}
        </p>
      )}
    </div>
  );
};

export default ModalField;
