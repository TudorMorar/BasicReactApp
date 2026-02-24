import { useState } from 'react';
import { AnimatePresence } from "framer-motion";
import Header from "./Header";
import Logo from "./Logo";
import Navbar from "./Navbar";
import Body from "./Body";

function App() {
  const [section, setSection] = useState('acasă');

  return (
    <div className="app">
      <div className='top-bar'>
        <Logo/>
        <Header/>
      </div>
      <div>
        <Navbar onSelect={setSection} current={section} />
        <AnimatePresence mode="wait">
          <Body section={section} key={section} />
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;
