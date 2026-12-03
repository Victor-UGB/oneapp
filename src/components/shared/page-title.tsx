interface PageTitleProps {
  title: string;
  description?: string;
}

export default function PageTitle({ title, description }: PageTitleProps) {
  return (
    <div>
      <h1>{title}</h1>
      <h3> {description}</h3>
    </div>
  );
}
