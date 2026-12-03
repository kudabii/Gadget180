
import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import { deliveryAreas } from "./deliveryAreas";

export default function CityDropdown({ state, value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const dropdownRef = useRef(null);
  const inputRef = useRef(null);

  const cities = [...(deliveryAreas[state] || [])].sort();

  const filteredCities = cities.filter((city) =>
    city.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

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
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  function openDropdown() {
    if (!state) return;

    setSearchQuery("");
    setIsOpen(true);
  }

  function handleSelect(city) {
    onChange(city);
    closeDropdown();
  }

  function handleKeyDown(e) {
    if (e.key === "Escape") {
      closeDropdown();
    }

    if (e.key === "Enter" && isOpen) {
      e.preventDefault();

      if (filteredCities.length === 1) {
        handleSelect(filteredCities[0]);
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
          isOpen ? "state-dropdown-trigger-active" : ""
        }`}
      >
        <input
          ref={inputRef}
          id="city"
          type="text"
          className="state-dropdown-input"
          placeholder={
            !state
              ? "Select a state first"
              : value || "Select your city or area"
          }
          value={isOpen ? searchQuery : value}
          disabled={!state}
          onFocus={openDropdown}
          onClick={() => {
            if (!isOpen) openDropdown();
          }}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          aria-expanded={isOpen}
          aria-controls="city-options"
        />

        <button
          type="button"
          className="state-dropdown-toggle"
          disabled={!state}
          aria-label="Toggle city options"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            if (isOpen) {
              closeDropdown();
            } else {
              inputRef.current?.focus();
              openDropdown();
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

      {isOpen && state && (
        <div className="state-dropdown-menu" id="city-options">
          {filteredCities.map((city) => (
            <button
              key={city}
              type="button"
              className={`state-dropdown-option ${
                value === city ? "state-dropdown-option-selected" : ""
              }`}
              aria-pressed={value === city}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => handleSelect(city)}
            >
              {city}

              {value === city && <Check size={16} />}
            </button>
          ))}

          {filteredCities.length === 0 && (
            <p className="state-dropdown-empty">
              No matching areas found.
            </p>
          )}

          <button
            type="button"
            className="state-dropdown-option"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => handleSelect("Other")}
          >
            Other area
          </button>
        </div>
      )}
    </div>
  );
}
