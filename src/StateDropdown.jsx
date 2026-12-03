import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import { deliveryStates } from "./deliveryRates";

export default function StateDropdown({ value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setIsOpen(false);
      }
    }

    function handleEscape(e) {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  function handleSelect(state) {
    onChange(state);
    setIsOpen(false);
    buttonRef.current?.focus();
  }

  return (
    <div className="state-dropdown" ref={dropdownRef}>
      <button
        ref={buttonRef}
        id="state"
        type="button"
        aria-expanded={isOpen}
        aria-controls="state-options"
        className={`state-dropdown-trigger ${
          isOpen ? "state-dropdown-active" : ""
        }`}
        onClick={() => setIsOpen((previous) => !previous)}
      >
        <span>{value || "Select your state"}</span>

        <ChevronDown
          size={18}
          className={`state-dropdown-chevron ${
            isOpen ? "state-dropdown-chevron-open" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="state-dropdown-menu" id="state-options">
          {deliveryStates.map((state) => (
            <button
              type="button"
              key={state}
              aria-pressed={value === state}
              className={`state-dropdown-option ${
                value === state
                  ? "state-dropdown-option-selected"
                  : ""
              }`}
              onClick={() => handleSelect(state)}
            >
              <span>{state}</span>

              {value === state && <Check size={16} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}