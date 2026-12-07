'use client';

import {Skeleton} from 'antd';
import axios from 'axios';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { cacheSeries, readCachedSeries } from '@/data/series-cache';

export default function ReadPage() {
    const [harry, setHarry] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function buscarHarry() {
            try {
                const resp = await axios.get('/api/series');
                setHarry(resp.data);
                cacheSeries(resp.data);
                toast.success('Séries locais carregadas!', {id: 'read' });
            } catch (error) {
                console.error('Erro ao acessar a API local:', error);
                setHarry(readCachedSeries());
                toast.error('API local indisponível. Dados salvos exibidos.', {id: 'read' });
            } finally {
                setLoading(false);
            }
        }

        buscarHarry();
    }, []);

    return (
        <main>
            <h2>Read</h2>
            <p>As séries são carregadas pela API local do projeto, sem serviço externo.</p>
           
           {loading ? (
                <div className={"skeleton"}>
                <Skeleton active />
                </div>
            ) : (
                <ul>
                    {harry.map((item) => (
                        <li key={item.id}>{item.name}</li>
                    ))}
                </ul>
            )}
        </main>
    );
}