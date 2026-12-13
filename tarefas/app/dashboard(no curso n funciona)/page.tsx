import { GetServerSideProps } from 'next'
import styles from './styles.module.css'
import Head from 'next/head'


export default function Dashboard(){
console.log("BUSCANDO PELO SERVER SIDE")

    return(
        <div className={styles.container}>
            <Head>
                <title>Meu painel de tarefas</title>
            </Head>

            <h1>Pagina painel</h1>
        </div>
    )
}

export const getServerSideProps: GetServerSideProps = async ({ req }) => {
    

    return {
        props: {},

    }
}