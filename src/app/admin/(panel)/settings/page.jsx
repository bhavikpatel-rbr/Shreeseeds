import { requireUser } from '../../../../lib/auth';
import { prisma } from '../../../../lib/db';
import { DEFAULT_SETTINGS } from '../../../../content/defaults';
import SettingsEditor from './SettingsEditor';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Site Settings' };

export default async function SettingsPage() {
  await requireUser('super_admin');
  const rows = await prisma.setting.findMany();
  const settings = structuredClone(DEFAULT_SETTINGS);
  for (const { key, value } of rows) settings[key] = { ...(settings[key] || {}), ...value };
  return <SettingsEditor initial={settings} />;
}
