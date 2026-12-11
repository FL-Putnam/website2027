/**
 * Placeholder shown inside a blok when a required field is blank, so editors
 * see what to fill in instead of an empty box or a crash.
 */
export default function EmptyState({ label }: { label: string }) {
  return (
    <span className="empty-state" role="note">
      {label}
    </span>
  );
}
