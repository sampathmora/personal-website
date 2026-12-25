type QrMarkProps = {
  svg: string;
  size?: "md" | "lg";
};

export function QrMark({ svg, size = "md" }: QrMarkProps) {
  const dimension = size === "lg" ? "h-64 w-64 sm:h-72 sm:w-72" : "h-52 w-52";

  return (
    <div
      className="inline-flex rounded-[1.25rem] bg-white p-3 shadow-[0_12px_40px_rgba(17,17,16,0.08)]"
      role="img"
      aria-label="QR code linking to Sampath Mora’s website"
    >
      <div
        className={`${dimension} [&_svg]:h-full [&_svg]:w-full`}
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    </div>
  );
}
