
import { NextResponse } from 'next/server';
import { createSeries, loadSeries, writeSeries } from '@/data/series-store';

export async function GET() {
    const series = await loadSeries();
    return NextResponse.json(series);
}

export async function POST(request) {
    const values = await request.json();

    if (!values || typeof values !== 'object' || Array.isArray(values) ||
        typeof values.name !== 'string' || !values.name.trim()) {
        return NextResponse.json(
            { message: 'O nome da série é obrigatório.' },
            { status: 400 }
        );
    }

    const series = await loadSeries();
    const created = createSeries(values);
    series.push(created);
    await writeSeries(series);

    return NextResponse.json(created, { status: 201 });
}
