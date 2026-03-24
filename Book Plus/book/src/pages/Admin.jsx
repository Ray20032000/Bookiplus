import { useEffect, useState } from "react";

function Admin() {
    const [livros, setLivros] = useState([]);

    useEffect(() => {
        fetch("https://apps-api-livros.ucxocw.easypanel.host/livro")
            .then(res => res.json())
            .then(data => setLivros(data));
    }, []);

    const excluirLivro = async (id) => {
        await fetch(`https://apps-api-livros.ucxocw.easypanel.host/livro/${id}`, {
            method: "DELETE"
        });

        setLivros(livros.filter(l => l.id !== id));
    };

    return (
        <div>
            <h1>Painel Admin</h1>

            {livros.map(livro => (
                <div key={livro.id}>
                    <h3>{livro.titulo}</h3>
                    <button>Editar</button>
                    <button onClick={() => excluirLivro(livro.id)}>Excluir</button>
                </div>
            ))}
        </div>
    );
}

export default Admin;