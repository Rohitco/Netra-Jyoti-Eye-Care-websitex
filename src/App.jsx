import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Facilities from './components/Facilities';
import CheckupTimes from './components/CheckupTimes';
import OperationTypes from './components/OperationTypes';
import Appointments from './components/Appointments';
import AIAgent from './components/AIAgent';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Facilities />
        <CheckupTimes />
        <OperationTypes />
        <Appointments />
        <AIAgent />
      </main>
      <Footer />
    </>
  );
}
