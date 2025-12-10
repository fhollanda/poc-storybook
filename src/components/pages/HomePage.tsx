import { LandingTemplate } from '../templates/LandingTemplate';
import { Button } from '../atoms/Button';

export function HomePage() {
  return (
    <LandingTemplate>
      <section className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-3xl font-bold mb-4">Bem-vindo!</h2>
        <p className="text-gray-600">Exemplo de página construída com Atomic Design.</p>
        <div className="mt-6">
          <Button>Começar</Button>
        </div>
      </section>
    </LandingTemplate>
  );
}

export default HomePage;
