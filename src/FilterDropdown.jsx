import { useState, useEffect, useRef, useId } from "react";
import { ChevronDown, Check } from "lucide-react";

export default function FilterDropdown({
  name,
  value,
  options,
  onChange,
  label,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);
  const dropdownId = useId();

  const selectedOption = options.find(
    (option) => option.value === value
  );

  useEffect(() => {
    function handleOutsideClick(e) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );
    };
  }, []);

  function handleSelect(optionValue) {
    onChange(name, optionValue);
    setIsOpen(false);
    buttonRef.current?.focus();
  }

  function handleKeyDown(e) {
    if (e.key === "Escape") {
      setIsOpen(false);
      buttonRef.current?.focus();
    }

    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();

      if (!isOpen) {
        setIsOpen(true);
        return;
      }

      const buttons = Array.from(
        dropdownRef.current.querySelectorAll(
          ".filter-dropdown-option"
        )
      );

      const currentIndex = buttons.indexOf(
        document.activeElement
      );

      let nextIndex;

      if (currentIndex === -1) {
        nextIndex =
          e.key === "ArrowDown" ? 0 : buttons.length - 1;
      } else {
        nextIndex =
          e.key === "ArrowDown"
            ? (currentIndex + 1) % buttons.length
            : (currentIndex - 1 + buttons.length) %
              buttons.length;
      }

      buttons[nextIndex]?.focus();
    }
  }

  return (
    <div
      className="filter-dropdown"
      ref={dropdownRef}
      onKeyDown={handleKeyDown}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsOpen(false);
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className={`filter-dropdown-trigger ${
          isOpen ? "filter-dropdown-open" : ""
        }`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={`${label}: ${selectedOption?.label || ""}`}
        aria-expanded={isOpen}
        aria-controls={isOpen ? dropdownId : undefined}
      >
        <span className="filter-dropdown-label">
          {selectedOption?.label || label}
        </span>

        <ChevronDown
          size={16}
          className={`filter-dropdown-arrow ${
            isOpen ? "filter-arrow-open" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          className="filter-dropdown-menu"
          id={dropdownId}
          role="group"
          aria-label={label}
        >
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`filter-dropdown-option ${
                value === option.value
                  ? "filter-option-selected"
                  : ""
              }`}
              aria-pressed={value === option.value}
              onClick={() => handleSelect(option.value)}
            >
              <span>{option.label}</span>

              {value === option.value && (
                <Check size={15} aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}