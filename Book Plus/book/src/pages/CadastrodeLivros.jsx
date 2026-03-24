import { useState } from "react";

function CadastroLivro() {
    const [livro, setLivro] = useState({
        imagem: "",
        titulo: "",
        categoria: "",
        descricao: "",
        autor: "",
        faixa_etaria: ""
    });

    const handleChange = (e) => {
        setLivro({ ...livro, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("https://apps-api-livros.ucxocw.easypanel.host/livro", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(livro)
            });

            if (response.ok) {
                alert("Livro cadastrado!");
            } else {
                alert("Erro ao cadastrar");
            }

        } catch (error) {
            console.error(error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input name="titulo" placeholder="Título" onChange={handleChange} />
            <input name="autor" placeholder="Autor" onChange={handleChange} />
            <input name="categoria" placeholder="Categoria" onChange={handleChange} />
            <input name="faixa_etaria" placeholder="Faixa etária" onChange={handleChange} />
            <input name="imagem" placeholder="URL da imagem" onChange={handleChange} />
            <textarea name="descricao" placeholder="Descrição" onChange={handleChange}></textarea>

            <button type="submit">Cadastrar</button>
        </form>
    );
}

export default CadastroLivro;