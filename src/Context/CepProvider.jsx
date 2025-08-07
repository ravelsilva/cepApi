import { useState } from 'react';
import { CepContext } from './CepContext';

export function CepProvider({ children }) {
  const [cep, setCep] = useState('');
  const [logradouro, setLogradouro] = useState('');
  const [bairro, setBairro] = useState('');
  const [cidade, setCidade] = useState('');
  const [estado, setEstado] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('Carregando dados do CEP...');
    if (!cep) {
      setError('Por favor, insira um CEP válido');

      setLogradouro('');
      setBairro('');
      setCidade('');
      setEstado('');
      setLoading(false);
      return;
    }
    if (cep.length !== 8) {
      setError('CEP deve ter 8 dígitos');

      setLogradouro('');
      setBairro('');
      setCidade('');
      setEstado('');
      setLoading(false);
      return;
    }
    const fetchApi = async () => {
      await fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then((res) => res.json())
        .then((res) => {
          setError('');
          if (res.erro) {
            setError('CEP não encontrado');

            setLogradouro('');
            setBairro('');
            setCidade('');
            setEstado('');
          } else {
            setMessage('Dados do CEP carregados com sucesso!');
            setError('');
            // Atualiza os estados com os dados retornados
            setLogradouro(res.logradouro);
            setBairro(res.bairro);
            setCidade(res.localidade);
            setEstado(res.uf);
          }
        })
        .catch((err) => {
          setError('Erro ao buscar dados do CEP');
          console.error(err.message);
        });
    };

    fetchApi();
    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  if (loading) {
    return <h1>Carregando...</h1>;
  }
  return (
    <CepContext.Provider
      value={{
        cep,
        setCep,
        logradouro,
        setLogradouro,
        bairro,
        setBairro,
        cidade,
        setCidade,
        estado,
        setEstado,
        loading,
        setLoading,
        error,
        message,
        setError,
        handleSubmit,
        handleKeyPress,
      }}>
      {children}
    </CepContext.Provider>
  );
}
