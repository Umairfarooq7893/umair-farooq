type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <header className="page-intro max-w-4xl">
      <p className="eyebrow mb-5 text-[#D8BE9D]">{eyebrow}</p>
      <h1 className="page-title font-serif">{title}</h1>
      <p className="page-description mt-6 max-w-2xl">{description}</p>
    </header>
  );
}
