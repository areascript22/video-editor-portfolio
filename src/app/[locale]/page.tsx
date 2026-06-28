import { useTranslations } from 'next-intl';

export default function HomePage() {
    const t = useTranslations('HomePage');

    return (
        <main className="min-h-screen flex flex-col">
            <section className="h-screen flex flex-col items-center justify-center bg-gray-900 text-white p-8">
                <h1 className="text-5xl font-bold mb-4">{t('title')}</h1>
                <p className="text-xl text-gray-300">{t('subtitle')}</p>
            </section>

            <section className="min-h-[50vh] bg-white text-black p-16 flex items-center justify-center">
                <h2 className="text-4xl font-bold">{t('aboutHeading')}</h2>
            </section>

            <section className="min-h-screen bg-gray-100 text-black p-16 flex items-center justify-center">
                <h2 className="text-4xl font-bold">{t('portfolioHeading')}</h2>
            </section>
        </main>
    );
}