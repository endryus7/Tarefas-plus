import styles from '../app/home.module.css'
import Image from 'next/image';

import heroImg from '../public/assets/hero.png'
import { GetStaticProps } from 'next';

import { db } from '@/src/services/firebaseConnection';

import { 
  collection,
   getDocs,
} from 'firebase/firestore';

interface HomeProps{
    posts: number;
    comments: number;
}

export default function Home({ posts, comments }: HomeProps) {
  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <div className={styles.logoContent}>
          <Image 
            className={styles.hero}
            alt='Logo Tarefas'
            src={heroImg}
            priority
          />
        </div>
        <h1 className={styles.title}>
          Sistema feito para você organizar <br />
          seus estudos e tarefas
        </h1>

        <div className={styles.infoContent}>
          <section className={styles.box}>
            <span>+{posts} posts</span>
          </section>
          <section className={styles.box}>
            <span>+{comments} comentários</span>
          </section>
        </div>
      </main>
    </div>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  //Buscar do banco os numeros e mandar para componente
  const commentRef = collection(db, "comments")
  const postRef = collection(db, "tarefas")

  const commentSnapshot = await getDocs(commentRef)
  const postSnapshot = await getDocs(postRef)

  return {
    props: {
        posts: postSnapshot.size || 0,
        comments: commentSnapshot.size || 0
    },
    revalidate: 60 // seria revalidade a cada 60 segundos
  }
}
