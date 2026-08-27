import { BotonInline } from "./components/BotonInline";
import { BotonClasico } from "./components/BotonClasico/BotonClasico";
import { Tarjeta } from "./components/Tarjeta/Tarjeta";
import { CajaStyled } from "./CajaStyled/CajaStyled";
import { AlertaTailwind } from "./components/AlertaTailwind/AlertaTailwind";

function App() { 
  return (
    <div>
      <h1>Practica 20260826</h1>
      {/* Renderiza el componente BotonInline */}
      <BotonInline />
      <BotonClasico />
      <Tarjeta />
      <CajaStyled />
      <AlertaTailwind />
    </div>
  );
}

export default App;