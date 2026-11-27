import React from "react";
import {
  UserRound,
  Layers3,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const OPTIONS = [
  {
    id: "single",
    title: "Single View",
    subtitle: "Front photo only",
    description: "One photo, one beautiful preview",
    Icon: UserRound,
  },
  {
    id: "three",
    title: "3 Sides View",
    subtitle: "Front, Left & Right",
    description: "Explore your look from every angle",
    Icon: Layers3,
  },
];

export default function ViewModeSelector({
  value = "three",
  onChange,
}) {
  return (
    <section className="ff-mode-section" aria-label="Preview mode">
      <div className="ff-mode-heading">
        <div>
          <span className="ff-studio-eyebrow">
            <Sparkles size={13} />
            AI STYLING STUDIO
          </span>

          <h2>Choose Your Preview</h2>
          <p>Select how you want to see your new look.</p>
        </div>
      </div>

      <div className="ff-mode-options">
        {OPTIONS.map((option) => {
          const selected = value === option.id;
          const Icon = option.Icon;

          return (
            <label
              key={option.id}
              className={`ff-mode-card ${
                selected ? "ff-mode-selected" : ""
              }`}
            >
              <input
                type="radio"
                name="generation-view-mode"
                value={option.id}
                checked={selected}
                onChange={() => onChange?.(option.id)}
                className="ff-mode-radio"
              />

              <div className="ff-mode-card-top">
                <span className="ff-mode-icon">
                  <Icon size={20} strokeWidth={1.8} />
                </span>

                <CheckCircle2
                  size={19}
                  className="ff-mode-check"
                  aria-hidden="true"
                />
              </div>

              <strong>{option.title}</strong>

              <span className="ff-mode-subtitle">
                {option.subtitle}
              </span>

              <small>{option.description}</small>
            </label>
          );
        })}
      </div>
    </section>
  );
}
