import { requireUser, hasRole } from '../../../../lib/auth';
import MediaLibrary from '../_components/MediaLibrary';

export const metadata = { title: 'Media' };

export default async function MediaPage() {
  const user = await requireUser('editor');
  return (
    <div className="adm-page">
      <header className="adm-page-head">
        <div>
          <p className="adm-eyebrow">Library</p>
          <h1>Photos &amp; <span className="serif">media</span></h1>
          <p className="adm-muted">Upload photos here, then pick them in any section, product or setting.</p>
        </div>
      </header>
      <div className="adm-card">
        <MediaLibrary mode="manage" canDelete={hasRole(user.role, 'admin')} />
      </div>
    </div>
  );
}
