import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import { deliveryStates } from "./deliveryRates";

export default function StateDropdown({ value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const dropdownRef = useRef(null);
  const inputRef = useRef(null);

  // FILTER STATES BASED ON SEARCH

  const filteredStates = deliveryStates.filter((state) =>
    state.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  // CLOSE DROPDOWN

  function closeDropdown() {
    setIsOpen(false);
    setSearchQuery("");
  }

  useEffect(() => {
    function handleOutsideClick(e) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        closeDropdown();
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

  // OPEN DROPDOWN

  function openDropdown() {
    setSearchQuery("");
    setIsOpen(true);
  }

  // HANDLE SEARCH

  function handleSearch(e) {
    setSearchQuery(e.target.value);
    setIsOpen(true);
  }

  // SELECT STATE

  function handleSelect(state) {
    onChange(state);
    closeDropdown();
  }

  // HANDLE KEYBOARD

  function handleKeyDown(e) {
    if (e.key === "Escape") {
      closeDropdown();
    }

    if (e.key === "Enter" && isOpen) {
      e.preventDefault();

      if (filteredStates.length === 1) {
        handleSelect(filteredStates[0]);
      }
    }
  }

  return (
    <div
      className="state-dropdown"
      ref={dropdownRef}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          closeDropdown();
        }
      }}
    >
      <div
        className={`state-dropdown-trigger ${
          isOpen ? "state-dropdown-active" : ""
        }`}
      >
        <input
          ref={inputRef}
          id="state"
          type="text"
          className="state-dropdown-input"
          placeholder={value || "Select your state"}
          value={isOpen ? searchQuery : value || ""}
          onChange={handleSearch}
          onFocus={openDropdown}
          onClick={() => {
            if (!isOpen) openDropdown();
          }}
          onKeyDown={handleKeyDown}
          aria-expanded={isOpen}
          aria-controls={isOpen ? "state-options" : undefined}
          autoComplete="off"
        />

        <button
          type="button"
          className="state-dropdown-toggle"
          aria-label={isOpen ? "Close states" : "Open states"}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            if (isOpen) {
              closeDropdown();
            } else {
              openDropdown();
              inputRef.current?.focus();
            }
          }}
        >
          <ChevronDown
            size={18}
            className={`state-dropdown-chevron ${
              isOpen ? "state-dropdown-chevron-open" : ""
            }`}
          />
        </button>
      </div>

      {isOpen && (
        <div className="state-dropdown-menu" id="state-options">
          {filteredStates.length > 0 ? (
            filteredStates.map((state) => (
              <button
                type="button"
                key={state}
                aria-pressed={value === state}
                className={`state-dropdown-option ${
                  value === state
                    ? "state-dropdown-option-selected"
                    : ""
                }`}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => handleSelect(state)}
              >
                <span>{state}</span>

                {value === state && <Check size={16} />}
              </button>
            ))
          ) : (
            <p className="state-dropdown-empty">
              No matching states found.
            </p>
          )}
        </div>
      )}
    </div>
  );
}