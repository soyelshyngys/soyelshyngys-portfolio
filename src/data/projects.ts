type Project = {
  id: number;
  title: string;
  titleRu: string;
  description: string;
  descriptionRu: string;
  tags: string[];
  github?: string;
  demo?: string;
} & ({ image: string; visual?: never } | { image?: never; visual: "audio" | "quality" | "snow" });

export const projects: Project[] = [
  {
    id: 5,
    title: "Speech Corpus Engineering",
    titleRu: "Создание речевых корпусов",
    description:
      "I split long recordings into speech clips, transcribe them and check each transcript against the audio.",
    descriptionRu:
      "Полный цикл работы с казахской речью из разных аудиоисточников: сбор, разделение, сегментация, транскрипция и проверка качества.",
    visual: "audio",
    demo: "https://soyelshyngys.github.io/#try-whisper",
    tags: ["ASR", "Python", "Demucs", "Silero VAD", "FFmpeg", "Whisper"],
  },
  {
    id: 6,
    title: "Speech Dataset Quality & Traceability",
    titleRu: "Качество и прослеживаемость речевых данных",
    description:
      "Quality checks for audio–transcript pairs, duplicate detection, metadata consistency, and verified dataset delivery across storage locations.",
    descriptionRu:
      "Проверка пар аудио и транскриптов, поиск дубликатов, согласованность метаданных и подтверждённая доставка датасетов между хранилищами.",
    visual: "quality",
    tags: ["Data Quality", "Evaluation", "Metadata", "Automation"],
  },
  {
    id: 1,
    title: "E-Commerce Platform for Temporun.kz",
    titleRu: "E-Commerce Платформа для Temporun.kz",
    description: "A running shoe store where shoppers can browse the catalogue and compare models.",
    descriptionRu: "Магазин беговой обуви с каталогом и выбором моделей.",
    image: "/uploads/IMG_1574.JPG",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    demo: "https://temporun.kz",
  },
  {
    id: 2,
    title: "Studex Marketplace",
    titleRu: "Маркетплейс Studex",
    description:
      "A marketplace where students can list second-hand items and message other students.",
    descriptionRu:
      "Площадка, где студенты могут продавать подержанные вещи и общаться друг с другом.",
    image: "/uploads/studex-logo02.png",
    tags: ["React", "Firebase", "Tailwind CSS", "Redux"],
    demo: "https://studex.kz",
  },
  {
    id: 3,
    title: "Snowfall at Astana Airport",
    titleRu: "Снегопад в аэропорту Астаны",
    description:
      "I tested whether adding a city weather station helps predict snow at the airport 30 minutes ahead.",
    descriptionRu:
      "Я проверил, помогают ли наблюдения городской метеостанции предсказать снег в аэропорту за 30 минут.",
    visual: "snow",
    tags: ["Python", "Logistic regression", "Boosted trees"],
    github: "https://github.com/soyelshyngys/astana-snowfall-nowcast",
    demo: "https://soyelshyngys.github.io/#try-snowfall",
  },
  {
    id: 4,
    title: "My 3D workspace",
    titleRu: "Моё рабочее место в 3D",
    description:
      "Each disk loads an experiment. The notebook holds my work history and the medal replays my race in Egypt.",
    descriptionRu:
      "На каждой дискете — эксперимент. В блокноте можно прочитать о моей работе, а нажав на медаль — посмотреть, как прошла гонка в Египте.",
    image: "/uploads/Шынгыс 21.0579850.jpg",
    tags: ["JavaScript", "Three.js", "WebGL"],
    github: "https://github.com/soyelshyngys/soyelshyngys.github.io",
    demo: "https://soyelshyngys.github.io/",
  },
];
