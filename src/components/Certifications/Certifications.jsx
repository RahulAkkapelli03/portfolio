import "./Certifications.css";

function Certifications() {

const certificates = [

"AWS Academy Cloud Foundations",

"AWS Academy Cloud Architecting",

"Cisco Introduction to Modern AI",

"Deloitte Data Analytics Job Simulation",

"AICTE Cloud Virtual Internship",

"Forage Job Simulation"

];

return(

<section className="certifications" id="certifications">

<h2>Certifications</h2>

<div className="certificate-container">

{

certificates.map((certificate,index)=>(

<div className="certificate-card" key={index}>

🏆

<h3>{certificate}</h3>

</div>

))

}

</div>

</section>

)

}

export default Certifications;