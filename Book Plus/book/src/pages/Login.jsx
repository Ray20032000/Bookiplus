import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from '../style/Cadastro.module.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("https://apps-api-livros.ucxocw.easypanel.host/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    senha
                })
            });

            const data = await response.json();

            if (response.ok) {
                // salva dados no localStorage
                localStorage.setItem("usuario", JSON.stringify(data));

                // redireciona
                navigate("/admin");
            } else {
                alert(data.mensagem || "Erro ao fazer login");
            }

        } catch (error) {
            console.error(error);
            alert("Erro na conexão com a API");
        }
    };
    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h2>Login</h2>

                <form onSubmit={handleSubmit}>
                    <div className={styles.formGroup}>
                        <label htmlFor="email">Email:</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="Digite seu email"
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="senha">Senha:</label>
                        <input
                            type="password"
                            id="senha"
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            required
                            placeholder="Digite sua senha"
                        />
                    </div>

                    <button type="submit" className={styles.btnPrimary}>
                        Entrar
                    </button>
                </form>

                <p className={styles.authLink}>
                    Não tem uma conta? <Link to="/cadastro">Cadastre-se</Link>
                </p>

                <p className={styles.authLink}>
                    <Link to="/">Voltar para a página inicial</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;