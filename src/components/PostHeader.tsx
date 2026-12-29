import { formatDateTime } from "../site";

type Props = {
  title: string;
  datetime: Date;
};

export default function PostHeader({ title, datetime }: Props) {
  return (
    <header>
      <h1 className="text-title leading-snug font-semibold">{title}</h1>
      <time dateTime={datetime.toISOString()} className="mt-4 block text-sm text-mute">
        {formatDateTime(datetime)}
      </time>
    </header>
  );
}
