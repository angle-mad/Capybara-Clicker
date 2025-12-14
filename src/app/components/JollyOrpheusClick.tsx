import Image from "next/image";

type JollyOrpheusClickProps = {
  onClick: () => void;
};

export default function JollyOrpheusClick({ onClick }: JollyOrpheusClickProps) {
  return (
    <button onClick={onClick}>
      <Image src="/capybara.jpg" width={400} height={400} alt="Capybara LOL" />
    </button>
  );
}