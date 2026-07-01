"use client";

import { useEffect, useState } from "react";
import { Field, FieldLabel } from "../ui/field";
import { Textarea } from "../ui/textarea";

const PLACEHOLDER_QUOTES = [
  "Type your Oscar-winning insights here...",
  "Write your review before Rotten Tomatoes ruins it...",
  "Drop your hot takes and cinematography rants here...",
  "Document exactly why you are crying at 2:00 AM here...",
  "Type your 'if they don't get together I'm suing' rants here...",
  "Insert your emotional baggage caused by Season 4 here...",
  "List all the reasons they should have just called the police...",
  "Track the plot holes before you forget them...",
  "Type your conspiracy theories about the ending here...",
  "Future viral review goes here...",
];
export function Notes() {
  const [placeholder, setPlaceholder] = useState("Type your notes here...");

  useEffect(() => {
    // Pick a random quote only on the client side after mounting
    const randomIndex = Math.floor(Math.random() * PLACEHOLDER_QUOTES.length);
    setPlaceholder(PLACEHOLDER_QUOTES[randomIndex]);
  }, []);
  return (
    <Field className="flex-1">
      <FieldLabel htmlFor="notes">Notes</FieldLabel>
      <Textarea id="notes" className="h-full" placeholder={placeholder} />
    </Field>
  );
}
