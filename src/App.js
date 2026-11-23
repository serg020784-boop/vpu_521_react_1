import './App.css';
import Header from './components/Header'; // подключаем Header
import Nav from './components/Nav';
import Footer from './components/Footer'; // подключаем Footer
import Main from './components/Main'; // подкючаем Main

// разметка атома, который вращается
// в Nav передаем menu, назначаем под каким именем menu прилетит в компонент props (props.menu)

function App()
{
    let menu =
    {
            "Главная"    : "/index",
            "Магазин"    : "/shop",
            "Новости"    : "/news",
            "О компании" : "/about",
            "Контакты"   : "/contacts"
    }
  return (
      <div className="App">
          <Header />
          <Nav menu= { menu } />
          <Main />
          <Footer />
      </div>
  );
}

export default App;
