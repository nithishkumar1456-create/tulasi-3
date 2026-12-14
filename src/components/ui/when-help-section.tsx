import React from "react";
import HoverRevealCards, { type CardItem } from "@/components/ui/cards";

const WHEN_HELP_ITEMS: CardItem[] = [
  {
    id: 1,
    subtitle: "Sign 01",
    title: "The issue has persisted for a long time",
    description:
      "The issues that you are experiencing are not settling on their own and require immediate intervention.",
    imageUrl: "/assets/img/care-calm-sleep.webp",
  },
  {
    id: 2,
    subtitle: "Sign 02",
    title: "Daily life is affected",
    description:
      "Your work, studies and relationships are experiencing a downfall and becoming harder to manage.",
    imageUrl: "/assets/img/care-family.webp",
  },
  {
    id: 3,
    subtitle: "Sign 03",
    title: "Medication management is inadequate",
    description:
      "If you have moved to Bangalore and you feel like the sudden lifestyle is taking over your mental health and you feel that the current treatment is not up to the mark, medication management is necessary.",
    imageUrl: "/assets/img/care-consultation.webp",
  },
];

export function WhenHelpSection() {
  return (
    <div className="container">
      <div className="go-when-help__head">
        <p className="go-eyebrow">when to consult</p>
        <h2 id="when-help-heading" className="go-display-title">
          When a best psychiatrist in Bangalore can help
        </h2>
        <p className="go-when-help__lead">
          There are a variety of conditions where you can consult a psychiatrist easily and search
          for a good psychiatrist near me to get help with concerns like these.
        </p>
      </div>

      <HoverRevealCards items={WHEN_HELP_ITEMS} />
    </div>
  );
}

export default WhenHelpSection;
