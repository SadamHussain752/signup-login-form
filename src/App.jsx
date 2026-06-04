import { useState } from 'react';
import Signup from "./components/signup";
import Login from "./components/login";

function App() {
  const [currentView, setCurrentView] = useState('signup');

  const toggleView = () => {
    setCurrentView(currentView === 'signup' ? 'login' : 'signup');
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-indigo-950 to-slate-950 flex items-center justify-center overflow-hidden font-sans">
     
      <div className="absolute top-[-100px] left-[-100px] w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-[80px] opacity-50 animate-blob"></div>
      <div className="absolute bottom-[-50px] right-[-50px] w-80 h-80 bg-purple-600 rounded-full mix-blend-multiply filter blur-[80px] opacity-50 animate-blob animation-delay-2000"></div>
      
   
      <div className="relative z-10 w-full px-4 flex justify-center">
        {currentView === 'signup' ? (
          <Signup onSwitch={toggleView} />
        ) : (
          <Login onSwitch={toggleView} />
        )}
      </div>
    </div>
  );
}

export default App;