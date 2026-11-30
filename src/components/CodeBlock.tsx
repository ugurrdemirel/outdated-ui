/** Monospace preformatted block — gray box, 1px border, horizontal scroll. */
export function CodeBlock({
  children,
}: {
  children: string;
}) {
  return (
    <pre className="oui-pre">
      <code>{children}</code>
    </pre>
  );
}
