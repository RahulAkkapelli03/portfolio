import "./Projects.css";

function Projects() {

  const projects = [

    {
      title: "Portfolio Website",

      tech: "React.js | HTML | CSS | JavaScript",

      description:
        "Developed a modern responsive portfolio website showcasing skills, projects, certifications and contact information."
    },

    {
      title: "Student Management System",

      tech: "React.js | Node.js | Express.js | SQL",

      description:
        "Built a full-stack student management system with CRUD operations and responsive user interface."
    }

  ];

  return (

<section className="projects" id="projects">

<h2>Projects</h2>

<div className="project-container">

{

projects.map((project,index)=>(

<div className="project-card" key={index}>

<h3>{project.title}</h3>

<h4>{project.tech}</h4>

<p>{project.description}</p>

<div className="project-buttons">



</div>

</div>

))

}

</div>

</section>

  );

}

export default Projects;