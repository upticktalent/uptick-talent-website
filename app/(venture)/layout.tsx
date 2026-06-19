import QueryProvider from '@/components/QueryClient';
import type { Metadata } from 'next';
export const metadata: Metadata = {
    title: 'Uptick Talent',
    description: 'Nurturing the Future of Tech and Business in Africa.',
};

export default function VentureLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <QueryProvider>
            <main className='bg-black w-full'>
                <section className=' text-white '>
                    {children}
                </section>
            </main>
        </QueryProvider>

    );
}
