import './App.css';
import Navbar from './components/Navbar'
import Intro from './components/Intro'
import Posts from './components/Posts'
import Works from './components/Works'
import Footer from './components/Footer'




function App() {
  return (
    <div className="App">
      <Navbar/>
      <Intro/>
      <Posts/>
      <Works/>
      <Footer/>
    </div>
  );
}

export default App;
