import HarryList from '@/components/HarryListLinkSSR';
import { Skeleton } from 'antd';
import { Suspense } from 'react';

export default function page() {
    return (
        <main>
            <h2>Get - Read</h2>
            <p>Os dados são salvos localmente. Clique em uma série para ver, editar ou excluir pelo ID.</p>
            <Suspense
                fallback={
                    <div className="skeleton">
                        <Skeleton active />
                    </div>
                }>
                <HarryList />
            </Suspense>
        </main>
    );
}