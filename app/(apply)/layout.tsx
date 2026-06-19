import type { Metadata } from 'next';
import QueryProvider from '@/components/QueryClient';
export const metadata: Metadata = {
    title: 'Uptick Talent',
    description: 'Nurturing the Future of Tech and Business in Africa.',
};

export default function UserLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>

            <QueryProvider>{children}</QueryProvider>

        </>
    );
}
