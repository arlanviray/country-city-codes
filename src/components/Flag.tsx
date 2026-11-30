type Props = { code: string; country: string };

export default function Flag({ code, country }: Props) {
  return (
    <img
      src={`./flags/${code.toLowerCase()}.svg`}
      className="flag"
      alt={`Flag of ${country}`}
    />
  );
}
