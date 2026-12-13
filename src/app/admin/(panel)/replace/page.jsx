import { requireUser } from '../../../../lib/auth';
import FindReplace from './FindReplace';

export const metadata = { title: 'Find & Replace' };

export default async function ReplacePage() {
  await requireUser('admin');
  return <FindReplace />;
}
