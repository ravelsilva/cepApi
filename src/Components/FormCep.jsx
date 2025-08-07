import React from 'react';
import { useCep } from '../Context/useCep';

const FormCep = () => {
  const {
    setCep,
    logradouro,
    setLogradouro,
    bairro,
    setBairro,
    cidade,
    setCidade,
    estado,
    setEstado,
    error,
    message,
    handleSubmit,
    handleKeyPress,
  } = useCep();
  return (
    <div>
      {(error && <p className='error'>{error}</p>) ||
        (message && <p className='message'>{message}</p>)}

      <form
        onKeyDown={handleKeyPress}
        className='formData'>
        <label>
          Cep:
          <input
            className='cepInput'
            onChange={(e) => setCep(e.target.value)}
            type='number'
            required
          />
        </label>
        <label>
          Logradouro:
          <input
            value={logradouro}
            onChange={(e) => setLogradouro(e.target.value)}
            type='text'
            readOnly
          />
        </label>
        <label>
          Bairro:
          <input
            value={bairro}
            onChange={(e) => setBairro(e.target.value)}
            type='text'
            readOnly
          />
        </label>
        <label>
          Cidade:
          <input
            value={cidade}
            onChange={(e) => setCidade(e.target.value)}
            type='text'
            readOnly
          />
        </label>
        <label>
          Estado:
          <input
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
            type='text'
            readOnly
          />
        </label>
        <button onClick={handleSubmit}>Procurar Cep</button>
      </form>
    </div>
  );
};

export default FormCep;
