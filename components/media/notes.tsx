"use client";

import { useEffect, useState } from "react";
import { Field, FieldLabel } from "../ui/field";
import { Textarea } from "../ui/textarea";
import { useMediaActions } from "@/hooks/useMediaActions";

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
export function Notes({
  notes,
  mediaId,
  mediaType,
}: {
  notes?: string | null;
  mediaId: string;
  mediaType: "movie" | "tv";
}) {
  const identity = { tmdbId: mediaId, mediaType };
  const [placeholder, setPlaceholder] = useState("Type your notes here...");
  const [text, setText] = useState(notes || "");
  const actions = useMediaActions();

  // Sync state if the notes prop changes from the database externally
  useEffect(() => {
    if (notes !== undefined && notes !== null) {
      setText(notes);
    }
  }, [notes]);

  useEffect(() => {
    // Pick a random quote only on the client side after mounting
    const randomIndex = Math.floor(Math.random() * PLACEHOLDER_QUOTES.length);
    setPlaceholder(PLACEHOLDER_QUOTES[randomIndex]);
  }, []);

  // Save to Firestore when the user clicks away / stops typing
  const handleBlur = async () => {
    try {
      await actions.saveDetails(identity, { notes: text });
    } catch (error) {
      console.error("Failed to save notes:", error);
    }
  };
  return (
    <Field className="flex-1">
      <FieldLabel htmlFor="notes">Notes</FieldLabel>
      <Textarea
        id="notes"
        className="h-full"
        placeholder={placeholder}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onBlur={handleBlur}
      />
    </Field>
  );
}
