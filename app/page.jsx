import CatalogDesktop from '@/components/catalog-desktop.jsx';
import CatalogMobile from '@/components/catalog-mobile.jsx';

export default function Page() {
  return (
    <>
      <div className="responsive-desktop"><CatalogDesktop/></div>
      <div className="responsive-mobile"><CatalogMobile/></div>
    </>
  );
}
