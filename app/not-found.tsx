import { Button } from '../src/components/ui/button';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '404 - Pagina niet gevonden | Groot Online',
  description: 'De pagina die je zoekt bestaat niet. Ga terug naar de homepage van Groot Online.',
};

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Pagina niet gevonden</h2>
      <Button asChild>
        <a href="/">Terug naar home</a>
      </Button>
    </div>
  )
}