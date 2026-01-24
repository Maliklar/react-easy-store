type Props = React.DetailedHTMLProps<
  React.InputHTMLAttributes<HTMLInputElement>,
  HTMLInputElement
>;

export default function Input(props: Props) {
  return (
    <input
      className="border p-2 rounded-2xl shadow-2xl bg-black/50 w-full"
      {...props}
    />
  );
}
