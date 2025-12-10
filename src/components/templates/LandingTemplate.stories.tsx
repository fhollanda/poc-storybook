import LandingTemplate from './LandingTemplate';

export default {
  title: 'Templates/LandingTemplate',
  component: LandingTemplate,
};

export const Default = () => (
  <LandingTemplate>
    <h2 className="text-lg font-bold">Bem-vindo!</h2>
    <p>Exemplo de página construída com Atomic Design.</p>
  </LandingTemplate>
);
