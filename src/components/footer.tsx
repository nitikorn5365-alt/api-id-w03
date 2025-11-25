type FooterProps = {
  className?: string;
};

export default function Footer({ className }: FooterProps) {
  return (
    <address className={className}>
      © Information Technology Program Faculty of Computer Science and Information Technology
    </address>
  );
}
