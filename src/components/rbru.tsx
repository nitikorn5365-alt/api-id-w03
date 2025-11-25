type RbruProps = {
  className?: string;
};

export default function Footer({ className }: RbruProps) {
  return (
    <address className={className}>
      © Rambhai Barni Rajabhat University
    </address>
  );
}
