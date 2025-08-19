import React from 'react';
import SignUpForm1 from './components/SignUpForm1';
import SignUpForm2 from './components/SignUpForm2';


const App = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="flex gap-8 flex-wrap justify-center">
        <div className="w-full md:w-[400px]">
          <SignUpForm1 />
        </div>

        <div className="w-full md:w-[400px]">
          <SignUpForm2 />
        </div>
      </div>
    </div>
  );
};

export default App;