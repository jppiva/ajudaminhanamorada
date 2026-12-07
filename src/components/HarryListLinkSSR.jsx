'use client';

import { Empty, Skeleton } from 'antd';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { refreshSeriesCache } from '@/data/series-cache';
import toast from 'react-hot-toast';

export default function Harry() {
  const [harry, setHarry] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSeries() {
      try {
        const series = await refreshSeriesCache();
        setHarry(series);
      } catch (error) {
        console.error('Erro ao buscar séries locais', error);
        toast.error('Não foi possível carregar as séries locais.');
      } finally {
        setLoading(false);
      }
    }

    loadSeries();
  }, []);

  if (loading) {
    return <Skeleton active />;
  }

  if (harry.length === 0) {
    return <Empty description="Nenhuma série cadastrada" />;
  }

  return (
    <ul>
      {harry.map((item) => (
        <li key={item.id}>
          <Link href={`/read/${item.id}`}>{item.name}</Link>
        </li>
      ))}
    </ul>
  );
}
