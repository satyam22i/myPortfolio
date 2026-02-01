import Header from './components/Header.jsx';
import Highlights from './components/Highlight.jsx';
import Work from './components/Work.jsx'; 
import Footer from './components/Footer.jsx';
import Skills from './components/Skills.jsx'; // Import new component

function App() {
  return (
    <div>
      <Header />
      <Highlights />
      <Skills />
      <Work /> {/* The new N26-style section */}
      <Footer />
    </div>
  );
}

export default App;