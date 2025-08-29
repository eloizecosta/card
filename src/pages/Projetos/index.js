import styles from './Projetos.module.css';
import Card from "../../componentes/Card";
import { useEffect, useState } from 'react';

export default function Projetos() {

    const [repositorios, setRepositorio] = useState([]);

    useEffect(() => {
        const buscaRepositorio = async () => {
            const resposta =  (await fetch ('https://api.github.com/users/eloizecosta/repos'));
            const dados = await resposta.json();
            setRepositorio(dados);
        }
        buscaRepositorio()
    }, [])
    console.log(repositorios);

    return (
        <section className={styles.projetos} >

            <h2>Meus Projetos</h2>
            
            {
                repositorios.length > 0 ? (
                    <section className={styles.lista}>
                        {
                            repositorios.map((repos) => (
                                <Card
                                    key={repos.id}
                                    titulo={repos.name}
                                    descricao={repos.description}
                                    url={repos.html_url}
                                />
                            ))
                        }
                    </section>

                ) : (
                    <p>Carregando repositórios...</p>
                )
            }
            

        </section>
    )
}