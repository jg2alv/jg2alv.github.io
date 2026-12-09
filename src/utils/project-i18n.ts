import { getEntry, type CollectionEntry } from 'astro:content';

type ProjectLocales = Record<'pt' | 'es', CollectionEntry<'projectTranslations'>>;
export function getProjectLocales(id: string): Promise<ProjectLocales> {
  return Promise.all([
    getEntry('projectTranslations', `pt/${id}`),
    getEntry('projectTranslations', `es/${id}`),
  ]).then(([pt, es]) => {
    if (!pt || !es) throw new Error(`Missing Portuguese or Spanish translation for project: ${id}`);
    return { pt, es };
  });
}

const disciplines: Record<string, { en: string; es: string }> = {
  'Mineração de Dados': { en: 'Data Mining', es: 'Minería de Datos' },
  'Matemática Discreta': { en: 'Discrete Mathematics', es: 'Matemáticas Discretas' },
  'Programação e Desenvolvimento de Software I': { en: 'Programming and Software Development I', es: 'Programación y Desarrollo de Software I' },
  'Programação e Desenvolvimento de Software II': { en: 'Programming and Software Development II', es: 'Programación y Desarrollo de Software II' },
  'Organização de Computadores 1': { en: 'Computer Organization 1', es: 'Organización de Computadores 1' },
  'Algoritmos 1': { en: 'Algorithms 1', es: 'Algoritmos 1' },
  'Algoritmos 2': { en: 'Algorithms 2', es: 'Algoritmos 2' },
  'Engenharia de Software 1': { en: 'Software Engineering 1', es: 'Ingeniería de Software 1' },
  'Computação Natural': { en: 'Natural Computing', es: 'Computación Natural' },
  'Redes de Computadores': { en: 'Computer Networks', es: 'Redes de Computadores' },
  'Introdução à Inteligência Artificial': { en: 'Introduction to Artificial Intelligence', es: 'Introducción a la Inteligencia Artificial' },
  'Introdução aos Sistemas Lógicos': { en: 'Introduction to Logic Systems', es: 'Introducción a los Sistemas Lógicos' },
  'Estrutura de Dados': { en: 'Data Structures', es: 'Estructuras de Datos' },
  'Introdução à Ciência de Dados': { en: 'Introduction to Data Science', es: 'Introducción a la Ciencia de Datos' },
  'Pesquisa Operacional': { en: 'Operations Research', es: 'Investigación de Operaciones' },
  'Proteção e Privacidade em Aprendizado de Máquina': { en: 'Protection and Privacy in Machine Learning', es: 'Protección y Privacidad en Aprendizaje Automático' },
  'Sistemas Operacionais': { en: 'Operating Systems', es: 'Sistemas Operativos' },
};

export function localizedDiscipline(value: string) {
  return { en: disciplines[value]?.en ?? value, pt: value, es: disciplines[value]?.es ?? value };
}
