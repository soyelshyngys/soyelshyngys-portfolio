import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/hooks/useLanguage";
import { motion, Variants } from "framer-motion";
import { ChevronDown, Briefcase, CalendarDays, MapPin } from "lucide-react";

type ExperienceEntry = {
  id: number;
  role: string;
  roleRu: string;
  company: string;
  period: string;
  periodRu: string;
  description: string;
  descriptionRu: string;
  highlights?: string[];
  highlightsRu?: string[];
  location?: string;
  locationRu?: string;
  skills: string[];
  colorClass: string;
};

const experienceData: ExperienceEntry[] = [
  {
    id: 8,
    role: "ASR / Speech Data Engineer",
    roleRu: "Инженер по распознаванию речи и речевым данным",
    company: "Public Association International Society “Qazaq Tili”",
    period: "Jun 2026 – Present",
    periodRu: "Июн 2026 – настоящее время",
    location: "Astana, Kazakhstan",
    locationRu: "Астана, Казахстан",
    description:
      "I prepare recordings for transcription, check the transcripts and track each clip back to its source.",
    descriptionRu:
      "Разрабатываю полный цикл обработки речевых данных: от разнородных аудиоисточников до структурированных корпусов с проверенным качеством для ручной и автоматической транскрипции.",
    highlights: [
      "Collect and prepare audiobooks, broadcasts, podcasts, and educational recordings; process audio with Demucs, Silero VAD, and FFmpeg for separation, speech detection, conversion, and segmentation.",
      "Integrate Whisper Turbo KSC2 and FreedomSpeech API for automated transcription, with speaker diarization and resumable batch processing.",
      "Apply XLM-R/Punct47 for punctuation and capitalization, then check language, repetition, and audio–transcript consistency.",
      "Deliver traceable datasets through deduplication, standardized metadata, quality validation, and verified synchronization across local and cloud storage.",
    ],
    highlightsRu: [
      "Собираю и подготавливаю аудиокниги, эфирные записи, подкасты и образовательные материалы; применяю Demucs, Silero VAD и FFmpeg для разделения, обнаружения речи, конвертации и сегментации.",
      "Интегрирую Whisper Turbo KSC2 и FreedomSpeech API для автоматической транскрипции с диаризацией и возобновляемой пакетной обработкой.",
      "Использую XLM-R/Punct47 для пунктуации и регистра, затем проверяю язык, повторы и согласованность аудио с транскриптом.",
      "Готовлю прослеживаемые датасеты: устраняю дубликаты, стандартизирую метаданные, проверяю качество и синхронизацию локального и облачного хранения.",
    ],
    skills: ["Python", "ASR", "Demucs", "Silero VAD", "FFmpeg", "Whisper", "Data Quality"],
    colorClass: "bg-[#FAF6E6] dark:bg-secondary/40",
  },
  {
    id: 9,
    role: "Data / Evaluation Engineer",
    roleRu: "Инженер по данным и оценке качества",
    company: "Public Association International Society “Qazaq Tili”",
    period: "Jan 2026 – Present",
    periodRu: "Янв 2026 – настоящее время",
    location: "Astana, Kazakhstan",
    locationRu: "Астана, Казахстан",
    description:
      "Contributing to a collaboration project with OpenAI in data and evaluation engineering.",
    descriptionRu: "Участвую в совместном проекте с OpenAI по инженерии данных и оценке качества.",
    highlights: [
      "Support evaluation workflows with reproducible data checks, consistent metadata, and traceable review results.",
    ],
    highlightsRu: [
      "Поддерживаю процессы оценки качества с воспроизводимыми проверками данных, единообразными метаданными и прослеживаемыми результатами ревью.",
    ],
    skills: ["Data Engineering", "Evaluation", "Quality Assurance", "Python"],
    colorClass: "bg-secondary/40 dark:bg-[#2A2A2A]",
  },
  {
    id: 1,
    role: "Data Analyst and Technical Support Specialist",
    roleRu: "Аналитик Данных и Специалист по Технической Поддержке",
    company: "Bilim Group, BMG Upskill",
    period: "Aug 2025 – Present",
    periodRu: "Август 2025 - настоящее время",
    description: "Current Project - Coursera Qazaqstan.",
    descriptionRu: "Актуальный Проект - Coursera Qazaqstan.",
    skills: ["Power BI/Cloud", "Excel", "SQL", "Python"],
    colorClass: "bg-secondary/40 dark:bg-[#2A2A2A]",
  },
  {
    id: 2,
    role: "Research Assistant Contract",
    roleRu: "Контракт Научного Ассистента",
    company: "High Frequency Measurement and Characterization Laboratory, Nazarbayev University",
    period: "Sep 2024 - Jan 2025",
    periodRu: "Сен 2024 - Янв 2025",
    description:
      "Conducted hyperparameter optimization using Bayesian optimization for S-parameter estimation. Implemented SVR modeling for RF device parameters and developed multi-model evaluation systems.",
    descriptionRu:
      "Выполнял оптимизацию гиперпараметров с использованием метода Байесовской оптимизации для оценки S-параметров. Реализовал SVR моделирование для параметров ВЧ устройств и разработал системы оценки нескольких моделей.",
    skills: ["Python", "Machine Learning", "RF Engineering", "Data Preprocessing"],
    colorClass: "bg-[#FAF6E6] dark:bg-secondary/40",
  },
  {
    id: 3,
    role: "Machine Learning Research Assistant",
    roleRu: "Научный Ассистент по Машинному Обучению",
    company: "DataScience Lab, Nazarbayev University",
    period: "June 2024 - Nov 2024",
    periodRu: "Июнь 2024 - Нояб 2024",
    description:
      "Conducted deep learning research focused on biomedical image segmentation using advanced models. Developed pipelines for data preprocessing and published findings with a focus on reproducibility.",
    descriptionRu:
      "Проводил исследования глубокого обучения, ориентированные на сегментацию биомедицинских изображений с использованием продвинутых моделей. Разрабатывал конвейеры для предварительной обработки данных и публиковал результаты с акцентом на воспроизводимость.",
    skills: ["Deep Learning", "Image Segmentation", "Python", "Research"],
    colorClass: "bg-secondary/40 dark:bg-[#2A2A2A]",
  },
  {
    id: 4,
    role: "Software Engineering Intern",
    roleRu: "Стажер по Программной Инженерии",
    company: "Ghalam LLP",
    period: "June 2024 - July 2024",
    periodRu: "Июнь 2024 - Июль 2024",
    description:
      "Spearheaded the design and development of a satellite subsystem health monitoring solution. Integrated real-time telemetry data with Grafana for interactive dashboards and analytics.",
    descriptionRu:
      "Возглавил разработку и дизайн решения для мониторинга работоспособности подсистем спутника. Интегрировал данные телеметрии в реальном времени с Grafana для интерактивных дашбордов и аналитики.",
    skills: ["Database Design", "Grafana", "System Integration", "Telemetry"],
    colorClass: "bg-[#FAF6E6] dark:bg-secondary/40",
  },
  {
    id: 5,
    role: "Data Analyst Intern",
    roleRu: "Стажер по Анализу Данных",
    company: "Astana Financial Services Authority",
    period: "Jul 2022 - Aug 2022",
    periodRu: "Июль 2022 - Авг 2022",
    description:
      "Designed data transformation scripts for 60+ tables, optimizing data processing for Power BI desktop. Created templates that automatically demonstrate financial measurements including Capital and Liquidity Ratios.",
    descriptionRu:
      "Разработал скрипты преобразования данных для более чем 60 таблиц, оптимизируя обработку данных для Power BI. Создал шаблоны, которые автоматически демонстрируют финансовые показатели, включая показатели капитала и ликвидности.",
    skills: ["Power BI", "Data Analysis", "Financial Analysis", "MS Excel"],
    colorClass: "bg-secondary/40 dark:bg-[#2A2A2A]",
  },
  {
    id: 6,
    role: "Java Backend Development Bootcamp",
    roleRu: "Буткемп по Java Backend Разработке",
    company: "Runtime and Nfactorial Educational Programming Centers",
    period: "Jan 2022 - May 2023",
    periodRu: "Янв 2022 - Май 2023",
    description:
      "Built and deployed robust RESTful APIs using Spring Boot with authentication mechanisms. Implemented a Java JPA/JPQL Tree Hierarchy Management System and created user-friendly interfaces.",
    descriptionRu:
      "Создал и развернул надежные RESTful API с использованием Spring Boot с механизмами аутентификации. Реализовал систему управления древовидной иерархией на Java JPA/JPQL и создал удобные интерфейсы.",
    skills: ["Java", "Spring Boot", "RESTful APIs", "Databases", "Microservices"],
    colorClass: "bg-[#FAF6E6] dark:bg-secondary/40",
  },
  {
    id: 7,
    role: "Officer Lieutenant 2-year Military Training Program",
    roleRu: "Двухлетняя программа военной подготовки офицеров-лейтенантов",
    company: "Nazarbayev University and Astana IT University",
    period: "Aug 2022 - July 2024",
    periodRu: "Авг 2022 - Июль 2024",
    description:
      "Completed a two-year military training program, developing leadership, operational planning, and team coordination skills through rigorous field exercises.",
    descriptionRu:
      "Завершил двухлетнюю программу военной подготовки, развивая лидерские навыки, навыки оперативного планирования и командной координации через интенсивные полевые учения.",
    skills: ["Leadership", "Strategic Planning", "Team Coordination", "Problem Solving"],
    colorClass: "bg-secondary/40 dark:bg-[#2A2A2A]",
  },
];

const Experience = () => {
  const { language } = useLanguage();
  const [expandedItem, setExpandedItem] = useState<number | null>(null);

  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const item: Variants = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };

  const handleItemClick = (id: number) => {
    setExpandedItem(expandedItem === id ? null : id);
  };

  return (
    <section id="experience" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 uppercase tracking-tight">
            {language === "en" ? "Work Experience" : "Опыт Работы"}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === "en"
              ? "Building reliable speech datasets and evaluation workflows, grounded in software engineering, analytics, and research."
              : "Создаю надёжные речевые датасеты и процессы оценки качества, опираясь на опыт в разработке, аналитике и исследованиях."}
          </p>
          <div className="mt-4 bg-primary/5 p-3 rounded-lg max-w-max mx-auto border border-primary/10">
            <p className="text-sm font-medium text-primary dark:text-primary flex items-center gap-2">
              <ChevronDown className="h-4 w-4 animate-bounce" />
              {language === "en"
                ? "Click on cards to see details"
                : "Нажмите на карточки для деталей"}
            </p>
          </div>
        </motion.div>

        <motion.div
          className="max-w-4xl mx-auto space-y-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {experienceData.map((exp) => (
            <motion.div
              key={exp.id}
              variants={item}
              onClick={() => handleItemClick(exp.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  handleItemClick(exp.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-expanded={expandedItem === exp.id}
              aria-controls={`experience-details-${exp.id}`}
              className={`group rounded-lg border border-border/50 transition-all duration-500 hover:border-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${exp.colorClass} backdrop-blur-sm overflow-hidden cursor-pointer`}
              whileHover={{
                boxShadow: "0 10px 30px -15px rgba(var(--primary), 0.15)",
                y: -5,
              }}
            >
              <div className="p-5 flex flex-col sm:flex-row sm:justify-between items-start gap-4">
                <div className="flex items-start gap-4">
                  <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Briefcase className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl tracking-tight group-hover:text-primary transition-colors duration-300">
                      {language === "en" ? exp.role : exp.roleRu}
                    </h3>
                    <p className="text-muted-foreground">{exp.company}</p>
                    {exp.location && (
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {language === "en" ? exp.location : exp.locationRu}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge
                    variant="outline"
                    className="flex items-center gap-1 bg-background/50 backdrop-blur-sm text-foreground"
                  >
                    <CalendarDays className="h-3 w-3" />
                    <span className="text-xs">{language === "en" ? exp.period : exp.periodRu}</span>
                  </Badge>
                  <motion.div
                    animate={{
                      rotate: expandedItem === exp.id ? 180 : 0,
                    }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.div>
                </div>
              </div>

              <motion.div
                id={`experience-details-${exp.id}`}
                aria-hidden={expandedItem !== exp.id}
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: expandedItem === exp.id ? "auto" : 0,
                  opacity: expandedItem === exp.id ? 1 : 0,
                }}
                transition={{
                  height: {
                    duration: 0.4,
                    ease: [0.04, 0.62, 0.23, 0.98],
                  },
                  opacity: { duration: 0.3 },
                }}
                className="px-5 pb-5 pt-0 border-t border-border/50 overflow-hidden"
              >
                <div className="mt-4">
                  <p className="mb-4 text-foreground">
                    {language === "en" ? exp.description : exp.descriptionRu}
                  </p>
                  {exp.highlights && (
                    <ul className="mb-4 list-disc space-y-2 pl-5 text-foreground">
                      {(language === "en"
                        ? exp.highlights
                        : (exp.highlightsRu ?? exp.highlights)
                      ).map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  )}
                  <div className="flex flex-wrap gap-2 mt-3">
                    {exp.skills.map((skill, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{
                          delay: idx * 0.05,
                          duration: 0.3,
                        }}
                      >
                        <Badge
                          variant="secondary"
                          className="font-medium hover:scale-105 transition-transform"
                        >
                          {skill}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
