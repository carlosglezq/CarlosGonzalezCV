import { Component } from '@angular/core';

interface Experiencia {
  puesto: string;
  organizacion: string;
  periodo: string;
  bullets: string[];
}

interface Proyecto {
  nombre: string;
  stack: string;
  bullets: string[];
}

interface Educacion {
  titulo: string;
  institucion: string;
  periodo: string;
}

interface GrupoHabilidades {
  categoria: string;
  items: string;
}

interface Idioma {
  nombre: string;
  nivel: string;
}

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly perfil = {
    nombre: 'Carlos González Quintanar',
    titulo: 'Estudiante de Ingeniería en Sistemas Computacionales',
    email: 'carlosglezq26@gmail.com',
    ubicacion: 'Aguascalientes, México',
    github: 'github.com/carlosglezq',
    githubUrl: 'https://github.com/carlosglezq',
    resumen:
      'Estudiante de Ingeniería en Sistemas Computacionales en la Universidad Autónoma de Aguascalientes, ' +
      'con experiencia como Project Manager en desarrollo de software para cumplimiento normativo (ISO/IEC 29110) ' +
      'y en proyectos full-stack. Interesado en desarrollo de software, automatización con IA, calidad de software ' +
      'y arquitecturas distribuidas.'
  };

  protected readonly experiencias: Experiencia[] = [
    {
      puesto: 'Project Manager — Cumplimiento ISO/IEC 29110',
      organizacion: 'FractalOps-Dev',
      periodo: '2026 – Actualidad',
      bullets: [
        'Lideré el desarrollo de una herramienta de cumplimiento ISO/IEC 29110 (Basic Profile, procesos PM y SI) para la generación automática de los 16 productos de trabajo requeridos, como archivos DOCX estructurados con paginación multisección, usando Node.js y la librería docx.',
        'Coordiné la arquitectura de la aplicación (frontend, backend y MongoDB) contenida en Docker Compose y su despliegue en Google Cloud Platform (VM Ubuntu 22.04, IP estática, llave de despliegue de GitHub).',
        'Resolví incidencias de contenedorización en un monorepo (conflictos de pnpm/node_modules, correcciones de Dockerfile, fallas de pruebas e2e con Playwright dependientes de health checks).',
        'Impulsé mejoras iterativas del producto mediante un esquema de evaluación automatizada de la calidad de los entregables generados.'
      ]
    }
  ];

  protected readonly proyectos: Proyecto[] = [
    {
      nombre: 'Plataforma de Torneos',
      stack: 'React, Express/Node.js, MySQL, TiDB, Render',
      bullets: [
        'Desarrollé una plataforma full-stack para gestión de torneos, con frontend en React y backend en Express/Node.js.',
        'Gestioné flujos de trabajo en Git (ramas, autenticación SSH, pull requests) en colaboración con un equipo, y realicé el despliegue del backend en Render con base de datos TiDB.'
      ]
    },
    {
      nombre: 'Software SV',
      stack: 'Documentación técnica, UML, Graphviz',
      bullets: [
        'Participé en el desarrollo de una plataforma SaaS de gestión de calidad industrial, generando documentación académica extensa que incluye diagramas UML (casos de uso y actividad) creados con Graphviz.'
      ]
    },
    {
      nombre: 'Lattice',
      stack: 'NestJS, Prisma, PostgreSQL',
      bullets: [
        'Implementé borrado lógico (soft delete) y un campo enum de moneda (Currency) en un backend con arquitectura monorepo usando NestJS y Prisma sobre PostgreSQL.'
      ]
    }
  ];

  protected readonly habilidades: GrupoHabilidades[] = [
    { categoria: 'Lenguajes', items: 'JavaScript/TypeScript, Python, SQL' },
    { categoria: 'Frameworks y librerías', items: 'React, Express, Node.js, NestJS, Flutter, Angular' },
    { categoria: 'Bases de datos', items: 'MySQL, PostgreSQL, MongoDB, TiDB' },
    { categoria: 'Herramientas y plataformas', items: 'Docker, Docker Compose, Git, Google Cloud Platform (GCP), Render, WSL/Ubuntu' },
    { categoria: 'Estándares y metodologías', items: 'ISO/IEC 29110, ISO/IEC 25010, CMMI, IEEE 829, ISO/IEC 27001, metodologías ágiles' }
  ];

  protected readonly educacion: Educacion = {
    titulo: 'Ingeniería en Sistemas Computacionales',
    institucion: 'Universidad Autónoma de Aguascalientes — Centro de Ciencias Básicas',
    periodo: '2023 – Actualidad'
  };

  protected readonly idiomas: Idioma[] = [
    { nombre: 'Inglés', nivel: 'Nivel C1' },
    { nombre: 'Español', nivel: 'Nativo' }
  ];

  protected readonly anioActual = new Date().getFullYear();
}
