async function buscarPost(id) {
  const url = 'https://jsonplaceholder.typicode.com/posts/' + id;

  try {
    const resposta = await fetch(url);
      

    if (!resposta.ok ) {
      throw new Error('Erro ao buscar post');
    }

    const post = await resposta.json();

    console.log('Título: ' + post.title);
    

  } catch (error) {
    console.error('Falha:', error.message);
  }
  
}
{
  buscarPost(1); 
}
