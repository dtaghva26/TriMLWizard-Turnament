import { useState } from 'react';
import PrepereForMLChampionship from './PrepereForMLChampionship';
import MLChampionship from './MLChampionship';

export default function App() {
  const [page, setPage] = useState('prepare');

  if (page === 'championship') return <MLChampionship />;
  return <PrepereForMLChampionship onQualify={() => setPage('championship')} />;
}
