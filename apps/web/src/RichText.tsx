/** Shows what is between "**" in bold. */
export const RichText = ({ children }: { children: string }) =>
  children.split('**').map((part, i) =>
    // biome-ignore lint/suspicious/noArrayIndexKey: the parts of a text never move
    i % 2 ? <strong key={i}>{part}</strong> : part,
  )
