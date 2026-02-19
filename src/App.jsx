import React from 'react';
import useLocalStorage from './useLocalStorage';
import useFetch from './useFetch';

const App = () => {
  const [produto, setProduto] = useLocalStorage('produto', '');
  const { data, request, loading, error } = useFetch();
  function handleClick({ target }) {
    setProduto(target.innerText);
  }

  React.useEffect(() => {
    async function fetchData() {
      const { response, json } = await request(
        'https://ranekapi.origamid.dev/json/api/produto/',
      );
      console.log(response, json);
    }
    fetchData();
  }, [request]);

  console.log(data);
  if (error) return <p>{error}</p>;
  if (loading) return <p>carregando.....</p>;
  if (data)
    return (
      <div>
        <p>produto preferido: {produto}</p>
        <button onClick={handleClick}>notebook</button>{' '}
        <button onClick={handleClick}>smartphone</button>
        {data.map((produto) => (
          <div key={produto.id}>
            <h1>{produto.nome}</h1>
          </div>
        ))}
      </div>
    );
  else {
    null;
  }
};

export default App;
