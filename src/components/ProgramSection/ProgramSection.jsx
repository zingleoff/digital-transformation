import styles from "./ProgramSection.module.scss";
import ProgramSmallCard from "./ProgramSmallCard/ProgramSmallCard";
import ProgramButton from "./ProgramButton/ProgramButton";
import ProgramBigCard from "./ProgrammBigCard/ProgramBigCard";
import Title from "../Title/Title";

const ProgramSection = () => {
  return (
    <div className={styles.program}>
      <div className={styles.section__wrap}>
        <div id="program" className={styles.program__container}>
          <Title className={styles.program__title}>ПРОГРАММА КОНФЕРЕНЦИИ</Title>

          <div className={styles.program__sections}>
            <div className={styles.program__section}>
              <ProgramSmallCard className={styles.program__eventCard}>
                <h3 className={styles.program__sectionTitle}>9:00–10:00</h3>
                <ProgramButton>РЕГИСТРАЦИЯ</ProgramButton>
              </ProgramSmallCard>
            </div>

            <div className={styles.program__section}>
              <ProgramBigCard className={styles.program__eventCard}>
                <h3 className={styles.program__sectionTitle}>10:00–11:15</h3>
                <div className={styles.program__sectionContainer}>
                  <ProgramButton>ПАНЕЛЬНАЯ ДИСКУССИЯ</ProgramButton>
                  <p>Цифровые технологии для бизнеса</p>
                </div>
                <div className={styles.program__details}>
                  <p>Место: конференц-зал экономического факультета.</p>
                  <p>Модератор — Назюта; спикеры — Квашин, Островская.</p>
                </div>
              </ProgramBigCard>
            </div>

            <div className={styles.program__section}>
              <ProgramSmallCard className={styles.program__eventCard}>
                <h3 className={styles.program__sectionTitle}>11:15–11:30</h3>
                <ProgramButton>ПЕРЕРЫВ</ProgramButton>
              </ProgramSmallCard>
            </div>

            <div className={styles.program__section}>
              <ProgramBigCard className={styles.program__eventCard}>
                <h3 className={styles.program__sectionTitle}>11:30–13:00</h3>
                <div className={styles.program__sectionContainer}>
                  <ProgramButton>ПАНЕЛЬНАЯ ДИСКУССИЯ</ProgramButton>
                  <p>
                    Цифровые технологии в сфере туризма и индустрии
                    гостеприимства
                  </p>
                </div>
                <div className={styles.program__details}>
                  <p>Место: конференц-зал экономического факультета.</p>
                  <p>
                    Модератор — Константиниди Христофор; спикер — Гернеший.
                  </p>
                </div>
              </ProgramBigCard>
            </div>

            <div className={styles.program__section}>
              <ProgramSmallCard className={styles.program__eventCard}>
                <h3 className={styles.program__sectionTitle}>13:00–13:30</h3>
                <ProgramButton>ПЕРЕРЫВ</ProgramButton>
              </ProgramSmallCard>
            </div>

            <div className={styles.program__section}>
              <ProgramBigCard className={styles.program__eventCard}>
                <h3 className={styles.program__sectionTitle}>13:30–14:50</h3>
                <div className={styles.program__sectionContainer}>
                  <ProgramButton>МОЛОДЕЖНАЯ СЕКЦИЯ</ProgramButton>
                  <p>Цифровые технологии в управлении</p>
                </div>
                <div className={styles.program__details}>
                  <p>Место: зал № 1.</p>
                </div>
              </ProgramBigCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramSection;
