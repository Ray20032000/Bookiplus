import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function DetalheLivro() {
    const { id } = useParams();
    const [livro, setLivro] = useState(null);

    useEffect(() => {
        fetch(`https://apps-api-livros.ucxocw.easypanel.host/livro/${id}`)
            .then(res => res.json())
            .then(data => setLivro(data.livro));
    }, [id]);

    if (!livro) return <p>Carregando...</p>;

    return (
        <div>
            <h1>{livro.titulo}</h1>
            <img src={livro.imagem} width="200" />
            <p>{livro.descricao}</p>
            <p><b>Autor:</b> {livro.autor}</p>
        </div>
    );
}

export default DetalheLivro;