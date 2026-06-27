type WordPressContentProps = {
  html: string;
  className?: string;
};

export default function WordPressContent({ html, className = "" }: WordPressContentProps) {
  return (
    <div
      className={`wp-content prose prose-lg max-w-none prose-headings:font-[family-name:var(--font-montserrat)] prose-headings:text-[#444] prose-a:text-[#d20505] prose-img:rounded-lg ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
