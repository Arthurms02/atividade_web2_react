import React from 'react';
import GaleriaDeImagens from './components/GaleriaDeImagens';
import Header from './components/Header';



function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <Header />
        <div className="p-8 bg-white shadow-md rounded-lg">
          <h1 className="text-2xl text-center font-regular text-indigo-600 mb-2">
            Minha Lista de Imagens 📷
          </h1>
          <GaleriaDeImagens />
        </div>
      </div>
    </div>
  );
}

export default App;
