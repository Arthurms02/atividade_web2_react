import { useState } from 'react';
import ImageCard from './ImageCard';

// Definimos o tipo de uma Imagem usando TypeScript
type Imagem = {
  id: number;
  src: string;
  alt: string;
  descricao: string;
};

function GaleriaDeImagens() {
  // Estado para armazenar nome da imagem a ser adicionada
  const [input, setInput] = useState('');

  const [descInput, setDescInput] = useState('');
  // Estado para armazenar a lista de Imagens
  const [imagens, setImage] = useState<Imagem[]>([]);

  const adicionarImagem = () => {
    if (input.trim() === '') return;
    const novaImagem: Imagem = {
      id: Date.now(),
      src: input,
      alt: descInput,
      descricao: descInput
    };
    setImage([...imagens, novaImagem]);
    setInput('');
    setDescInput('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row gap-4">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') {
              adicionarImagem();
            }
          }}
          placeholder="Digite o caminho da imagem"
          className="flex-1 p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="text"
          value={descInput}
          onChange={e => setDescInput(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') {
              adicionarImagem();
            }
          }}
          placeholder="Digite a descrição da imagem"
          className="flex-1 p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={adicionarImagem}
          className="px-4 py-2 bg-blue-500 text-white font-semibold rounded-md shadow-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Adicionar
        </button>
      </div>

      <ul className="space-y-4">
        {imagens.map(Imagem => (
          <li key={Imagem.id}>
            <ImageCard Image={Imagem} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default GaleriaDeImagens;
