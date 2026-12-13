type SectionHeadingProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      {eyebrow && (
        <p className={`eyebrow ${isDark ? "!text-caramel" : ""}`}>
          <span className="mr-2 inline-block h-px w-6 align-middle bg-caramel/60" aria-hidden />
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-4 text-[2.1rem] leading-[1.08] sm:text-[2.7rem] lg:text-[3.1rem] ${
          isDark ? "text-cream" : "text-espresso"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-[15.5px] leading-relaxed ${
            isDark ? "text-cream/65" : "text-espresso/65"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
