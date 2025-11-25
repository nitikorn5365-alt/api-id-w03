type HusoProps = {
  className?: string;
};

export default function Footer({ className }: HusoProps) {
  return (
    <address className={className}>
      © Faculty of Humanities and Social Sciences
    </address>
  );
}
