import styles from "./ProgramSection.module.scss";
import ProgramSmallCard from "./ProgramSmallCard/ProgramSmallCard";
import ProgramButton from "./ProgramButton/ProgramButton";
import ProgramBigCard from "./ProgrammBigCard/ProgramBigCard";
import Title from "../Title/Title";

const programItems = [
  {
    time: "9:00–10:00",
    card: "small",
    label: "РЕГИСТРАЦИЯ",
  },
  {
    time: "10:00–11:15",
    card: "big",
    label: "ПАНЕЛЬНАЯ ДИСКУССИЯ",
    title: "Цифровые технологии для бизнеса",
    details: [
      "Место: конференц-зал экономического факультета.",
      "Модератор — Назюта; спикеры — Квашин, Островская.",
    ],
  },
  {
    time: "11:15–11:30",
    card: "small",
    label: "ПЕРЕРЫВ",
  },
  {
    time: "11:30–13:00",
    card: "big",
    label: "ПАНЕЛЬНАЯ ДИСКУССИЯ",
    title: "Цифровые технологии в сфере туризма и индустрии гостеприимства",
    details: [
      "Место: конференц-зал экономического факультета.",
      "Модератор — Константиниди Христофор; спикер — Гернеший.",
    ],
  },
  {
    time: "13:00–13:30",
    card: "small",
    label: "ПЕРЕРЫВ",
  },
  {
    time: "13:30–14:50",
    card: "big",
    label: "МОЛОДЕЖНАЯ СЕКЦИЯ",
    title: "Цифровые технологии в управлении",
    details: ["Место: зал № 1."],
  },
];

const ProgramSection = () => {
  return (
    <div className={styles.program}>
      <div className={styles.section__wrap}>
        <div id="program" className={styles.program__container}>
          <Title className={styles.program__title}>ПРОГРАММА КОНФЕРЕНЦИИ</Title>

          <ol
            className={styles.program__sections}
            aria-label="Расписание конференции"
          >
            {programItems.map((item) => {
              const Card =
                item.card === "small" ? ProgramSmallCard : ProgramBigCard;

              return (
                <li key={item.time}>
                  <Card className={styles.program__eventCard}>
                    <h3 className={styles.program__sectionTitle}>
                      <span>{item.time}</span>
                    </h3>
                    {item.title ? (
                      <>
                        <div className={styles.program__sectionContainer}>
                          <ProgramButton>{item.label}</ProgramButton>
                          <p>{item.title}</p>
                        </div>
                        <div className={styles.program__details}>
                          {item.details.map((detail) => (
                            <p key={detail}>{detail}</p>
                          ))}
                        </div>
                      </>
                    ) : (
                      <ProgramButton>{item.label}</ProgramButton>
                    )}
                  </Card>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default ProgramSection;
