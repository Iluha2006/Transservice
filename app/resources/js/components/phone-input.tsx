import React, {useState, useRef, useEffect} from 'react';

interface PhoneInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
    value?: string | null;
    onChange?: (value: string) => void;
    required?: boolean;
}

function formatPhoneNumber(input: string): string {
    const digits = input.replace(/\D/g, '');

    let normalized = digits.startsWith('8') ? '7' + digits.slice(1) : digits;

    if (normalized.startsWith('7')) {
        normalized = normalized.slice(1);
    }

    normalized = normalized.slice(0, 10);

    if (normalized.length === 0) {
        return '+7 (';
    }

    if (normalized.length <= 3) {
        return `+7 (${normalized}`;
    }

    if (normalized.length <= 6) {
        return `+7 (${normalized.slice(0, 3)}) ${normalized.slice(3)}`;
    }

    if (normalized.length <= 8) {
        return `+7 (${normalized.slice(0, 3)}) ${normalized.slice(3, 6)}-${normalized.slice(6)}`;
    }

    return `+7 (${normalized.slice(0, 3)}) ${normalized.slice(3, 6)}-${normalized.slice(6, 8)}-${normalized.slice(8, 10)}`;
}

function getDigitsOnly(str: string): string {
    const digits = str.replace(/\D/g, '');

    return digits.startsWith('7') ? digits.slice(1) : digits;
}

function getCursorPositionInDigits(formattedValue: string, cursorPos: number): number {
    let digitCount = 0;

    for (let i = 0; i < cursorPos && i < formattedValue.length; i++) {
        if (/\d/.test(formattedValue[i]) && i >= 4) {
            digitCount++;
        }
    }

    return digitCount;
}

function getFormattedCursorPosition(formattedValue: string, digitPosition: number): number {
    if (digitPosition === 0) {
        return 4;
    }

    let digitCount = 0;

    for (let i = 4; i < formattedValue.length; i++) {
        if (/\d/.test(formattedValue[i])) {
            digitCount++;

            if (digitCount === digitPosition) {
                return i + 1;
            }
        }
    }

    return formattedValue.length;
}

export default function PhoneInput(
    {
        value = '',
        onChange,
        required = false,
        ...props
    }: PhoneInputProps
) {
    const [displayValue, setDisplayValue] = useState(() => {
        if (value && value !== '7' && value !== '+7') {
            return formatPhoneNumber(value);
        }

        return '+7 (';
    });
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const nextValue = value && value !== '7' && value !== '+7' ? formatPhoneNumber(value) : '+7 (';

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setDisplayValue(nextValue);
    }, [value]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        const cursorPosition = e.target.selectionStart || 4;

        if (!newValue.startsWith('+7 (')) {
            setDisplayValue('+7 (');

            if (onChange) {
                onChange('');
            }

            setTimeout(() => {
                if (inputRef.current) {
                    inputRef.current.setSelectionRange(4, 4);
                }
            }, 0);

            return;
        }

        const newDigits = getDigitsOnly(newValue);

        const limitedDigits = newDigits.slice(0, 10);

        const formatted = formatPhoneNumber(limitedDigits);
        setDisplayValue(formatted);

        if (onChange) {
            const fullNumber = limitedDigits.length > 0 ? '+7' + limitedDigits : '';
            onChange(fullNumber);
        }

        setTimeout(() => {
            if (inputRef.current) {
                const digitPos = getCursorPositionInDigits(newValue, cursorPosition);
                const newCursorPos = getFormattedCursorPosition(formatted, digitPos);
                inputRef.current.setSelectionRange(newCursorPos, newCursorPos);
            }
        }, 0);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        const input = e.currentTarget;
        const cursorPosition = input.selectionStart || 0;
        const selectionEnd = input.selectionEnd || 0;
        const hasSelection = cursorPosition !== selectionEnd;

        const controlKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Home', 'End', 'Tab', 'Escape'];

        if (controlKeys.includes(e.key) || e.ctrlKey || e.metaKey) {
            if ((e.key === 'Backspace' || e.key === 'Delete') && cursorPosition <= 4 && !hasSelection) {
                e.preventDefault();
            }

            return;
        }

        const currentDigits = getDigitsOnly(displayValue);

        if (currentDigits.length >= 10 && !hasSelection) {
            e.preventDefault();

            return;
        }

        if (!/^\d$/.test(e.key)) {
            e.preventDefault();
        }
    };

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
        const input = e.target;

        setTimeout(() => {
            const digits = getDigitsOnly(displayValue);

            if (digits.length > 0) {
                const endPosition = displayValue.length;
                input.setSelectionRange(endPosition, endPosition);
            } else {
                input.setSelectionRange(4, 4);
            }
        }, 0);
    };

    const handleSelect = (e: React.SyntheticEvent<HTMLInputElement>) => {
        const input = e.currentTarget;
        const start = input.selectionStart || 0;
        const end = input.selectionEnd || 0;

        if (start < 4) {
            setTimeout(() => {
                input.setSelectionRange(Math.max(start, 4), end);
            }, 0);
        }
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        if (required) {
            const digits = getDigitsOnly(displayValue);

            if (digits.length === 0) {
                e.target.setCustomValidity('Пожалуйста, заполните номер телефона');
            } else if (digits.length < 10) {
                e.target.setCustomValidity('Номер телефона должен содержать 10 цифр');
            } else {
                e.target.setCustomValidity('');
            }
        }

        if (props.onBlur) {
            props.onBlur(e);
        }
    };

    const handleInput = (e: React.FormEvent<HTMLInputElement>) => {
        e.currentTarget.setCustomValidity('');
    };

    return (
        <input
            ref={inputRef}
            type="text"
            value={displayValue}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onFocus={handleFocus}
            onSelect={handleSelect}
            onBlur={handleBlur}
            onInput={handleInput}
            placeholder="+7 (999) 123-45-67"
            required={required}
            {...props}
        />
    );
}
