// Starter SVGs inlined with fill="currentColor" so hover/focus can recolour them
// from CSS. All are decorative: the buttons carry their own accessible names.

export function DecrementIcon() {
  return (
    <svg aria-hidden="true" focusable="false" width="10" height="2" viewBox="0 0 10 2">
      <path fill="currentColor" d="M0 .375h10v1.25H0V.375Z" />
    </svg>
  );
}

export function IncrementIcon() {
  return (
    <svg aria-hidden="true" focusable="false" width="10" height="10" viewBox="0 0 10 10">
      <path
        fill="currentColor"
        d="M10 4.375H5.625V0h-1.25v4.375H0v1.25h4.375V10h1.25V5.625H10v-1.25Z"
      />
    </svg>
  );
}

export function RemoveIcon() {
  return (
    <svg aria-hidden="true" focusable="false" width="10" height="10" viewBox="0 0 10 10">
      <path
        fill="currentColor"
        d="M8.375 9.375 5 6 1.625 9.375l-1-1L4 5 .625 1.625l1-1L5 4 8.375.625l1 1L6 5l3.375 3.375-1 1Z"
      />
    </svg>
  );
}
