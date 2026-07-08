import React, { createContext, useContext, useState } from "react";

const CursorContext = createContext(null);

export function CursorProvider({ children }) {
  const [cursorVariant, setCursorVariant] = useState("default");
  const [cursorText, setCursorText] = useState("");

  const setVariant = (variant, text = "") => {
    setCursorVariant(variant);
    setCursorText(text);
  };

  return (
    <CursorContext.Provider value={{ cursorVariant, cursorText, setVariant }}>
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  const context = useContext(CursorContext);
  if (!context) {
    throw new Error("useCursor must be used within a CursorProvider");
  }
  return context;
}
