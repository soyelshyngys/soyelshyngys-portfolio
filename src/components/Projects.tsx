import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AudioLines, ClipboardCheck, Snowflake, Github, ExternalLink } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";

import { projects } from "@/data/projects";

const icons = { audio: AudioLines, quality: ClipboardCheck, snow: Snowflake };

const Projects = () => {
  const { language } = useLanguage();

  return (
    <section id="projects" className="bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 uppercase tracking-tight">
            {language === "en" ? "Selected Work" : "Избранные Проекты"}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === "en"
              ? "Speech, forecasting and a few things I built for other runners and students."
              : "Распознавание речи, прогноз погоды и проекты для бегунов и студентов."}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => {
            const Icon = project.visual && icons[project.visual];
            return (
              <Card
                key={project.id}
                className="overflow-hidden border border-border/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <div className="h-48 overflow-hidden bg-secondary">
                  {!Icon ? (
                    <img
                      src={project.image}
                      alt={language === "en" ? project.title : project.titleRu}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div
                      className="h-full flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-primary/20 via-background to-secondary text-primary"
                      aria-hidden="true"
                    >
                      <Icon className="h-16 w-16" />
                      <span className="text-xs font-bold uppercase tracking-[0.25em]">
                        {language === "en" ? "Current work" : "Текущая работа"}
                      </span>
                    </div>
                  )}
                </div>
                <CardHeader>
                  <CardTitle className="font-bold tracking-tight">
                    {language === "en" ? project.title : project.titleRu}
                  </CardTitle>
                  <CardDescription>
                    {language === "en" ? project.description : project.descriptionRu}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="font-medium">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                {(project.github || project.demo) && (
                  <CardFooter className="flex justify-between">
                    {project.github && (
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                        className="rounded-full font-bold uppercase tracking-tight"
                      >
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="mr-2 h-4 w-4" /> {language === "en" ? "Code" : "Код"}
                        </a>
                      </Button>
                    )}
                    {project.demo && (
                      <Button
                        size="sm"
                        asChild
                        className="rounded-full font-bold uppercase tracking-tight"
                      >
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" />{" "}
                          {language === "en" ? "Demo" : "Демо"}
                        </a>
                      </Button>
                    )}
                  </CardFooter>
                )}
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Button
            variant="outline"
            asChild
            className="rounded-full font-bold uppercase tracking-tight"
          >
            <a href="https://github.com/soyelshyngys" target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-4 w-4" />
              {language === "en" ? "View More on GitHub" : "Посмотреть больше на GitHub"}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
