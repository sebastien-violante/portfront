import styles from "./page.module.css";
import { getAllTrainings } from "@/utils/trainings";
import Image from "next/image";

export default async function Home() {

  const data = await getAllTrainings()
  console.log(data)
              
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        {data?.map((t) => (
      <div key={t.id}>{t.name}
      <img
        src={`https://localhost:8000/uploads/pictures/${t.logo}`}
        width={30}
        height={30}
        alt={t.logo}
      /></div>
    ))}
      </main>
    </div>
  );
}
