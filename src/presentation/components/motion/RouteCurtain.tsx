import { useLocation } from 'react-router-dom';

/** A wipe that uncovers each newly opened page. Not shown on the first load. */
export function RouteCurtain() {
  const { pathname, key } = useLocation();
  if (key === 'default') return null;
  return <div key={pathname} className="curtain" aria-hidden="true" />;
}
