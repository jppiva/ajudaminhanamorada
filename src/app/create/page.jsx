'use client';

import FormModal from '@/components/FormModal';
import { Button} from 'antd';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { cacheSeries, readCachedSeries } from '@/data/series-cache';

export default function CreatePage() {
    const [openModal, setOpenModal] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (values) => {
        setLoading(true);
        try {
            const response = await fetch('/api/series', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(values),
            });

            if (!response.ok) {
                throw new Error(`Não foi possível criar a série (${response.status}).`);
            }

            const created = await response.json();
            const series = readCachedSeries();
            cacheSeries([...series, created]);
            setOpenModal(false);
            toast.success('Série criada!', {id: 'create' });
        } catch (error) {
            toast.error('Erro ao criar série!', {id: 'create' });
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main>
            <h2>Post - Create</h2>
            <p>O formulário salva uma série localmente pela API do projeto.</p>
                  <Button type="primary" onClick={() => setOpenModal(true)}>
                    Nova série
                </Button>
                
                <FormModal
                    openModal={openModal}
                    confirmLoading={loading}
                    onSubmit={handleSubmit}
                    onCancel={() => setOpenModal(false)}
                />
        </main>
    );
}