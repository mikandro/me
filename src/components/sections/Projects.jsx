import { motion } from 'framer-motion';
import { useState } from 'react';
import ProjectCard from '../ui/ProjectCard';
import projectsData from '../../data/projects.json';
import './Projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('all');

  // Get unique technologies from all projects
  const allTechnologies = [...new Set(projectsData.flatMap(project => project.stack))];
  const filters = ['all', ...allTechnologies];

  // Filter projects based on selected technology
  const filteredProjects = filter === 'all'
    ? projectsData
    : projectsData.filter(project => project.stack.includes(filter));

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">My Projects</h2>
          <p className="projects-subtitle">
            Here are some of my recent projects that showcase my skills and experience
          </p>
        </motion.div>

        <motion.div
          className="project-filters"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {filters.map((tech) => (
            <button
              key={tech}
              className={`filter-btn ${filter === tech ? 'active' : ''}`}
              onClick={() => setFilter(tech)}
            >
              {tech === 'all' ? 'All' : tech}
            </button>
          ))}
        </motion.div>

        <div className="projects-grid">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
              />
            ))
          ) : (
            <motion.div
              className="no-projects"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <p>No projects found for this filter.</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
