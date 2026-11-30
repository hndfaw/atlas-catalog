import { CatalogHeader } from './components/layout/CatalogHeader';
import { RouteOutlet } from './routing/RouteOutlet';
import { usePathname } from './routing/usePathname';

export default function App() {
  const pathname = usePathname();

  return (
    <div className="app-shell">
      <CatalogHeader />
      <RouteOutlet pathname={pathname} />
    </div>
  );
}
