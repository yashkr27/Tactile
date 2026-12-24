import { Detail } from '../../components/detail';
export default function Page({ slug }: { slug: string }) {
  return <Detail slug={slug} service />;
}
