import DetailDesktop from '@/components/detail-desktop.jsx';
import DetailMobile from '@/components/detail-mobile.jsx';
import { CAMPAIGNS } from '@/components/data.js';

export function generateStaticParams() {
  return CAMPAIGNS.map((c) => ({ id: c.id }));
}

export default function Page({ params }) {
  const id = params.id;
  return (
    <>
      <div className="responsive-desktop"><DetailDesktop campaignId={id}/></div>
      <div className="responsive-mobile"><DetailMobile campaignId={id}/></div>
    </>
  );
}
