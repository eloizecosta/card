import './App.css';
import Menu from './componentes/Menu';
import Rodape from './componentes/Rodape';
import SobreMim from './componentes/SobreMim';
import Projetos from './pages/Projetos';

export default function App() {
  return (
    <div className="App">
      <Menu />
      <SobreMim />
      <Projetos/>
      <Rodape />
    </div>
  );
}

 
