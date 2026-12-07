'use client';

import {useEffect, useState} from 'react';
import { message } from 'antd';
import { readCachedSeries } from '@/data/series-cache';

export default function OfflinePage() {
    const [harry, setHarry] = useState([]);

    useEffect(() => {
        try {
            setHarry(readCachedSeries());
        } catch (error) {
            console.error('Erro ao carregar dados locais:', error);
            message.error('Não foi possível carregar os dados locais.');
        }
    }, []);

    return (
        <main>
            <h2>GET - Offline</h2>
            <p>Esta página usa os dados salvos neste navegador e não consulta a API.</p>
            <ul>
                {harry.map((item) => (
                    <li key={item.id}>{item.name}</li>
                ))}
            </ul>
        </main>
    )
}
