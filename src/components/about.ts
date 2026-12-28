export function About() {
  return `
<section
    id="about"
    class="px-0 py-32 max-w-6xl mx-auto text-center"
>
    
 <div
    class="absolute inset-0 -z-10
      bg-[radial-gradient(circle_at_center,rgba(255,47,125,0.12),transparent_60%)]">
  </div>

  <!-- Small Label -->
  <span class="text-primary text-sm tracking-widest uppercase">
    About Me
  </span>

  <!-- Main Heading -->
  <h2 class="text-4xl md:text-4xl font-extrabold mt-3 mb-4 leading-tight">
    Focused on building
  <span class="text-primary">digital experiences</span>
  </h2>

  <!-- Description -->
  <p class="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed mb-6">
    I enjoy exploring emerging technologies, experimenting with new ideas, 
    and developing applications that combine innovation with practical functionality. 
    My focus is on continuous learning, problem-solving, and building technology-driven solutions
  </p>

  <!-- Skills -->
  <h3 class="text-2xl font-semibold mb-8">
    My Skills
  </h3>

  <div class="flex flex-wrap justify-center gap-4">
      ${skill("Python")}
      ${skill("C")}
      ${skill("Machine Learning")}
      ${skill("Deep Learning")}
      ${skill("NLP")}
      ${skill("GCN")}
      ${skill("NER")}
      ${skill("POS Tagging")}
      ${skill("LLMs")}
      ${skill("Prompt Engineering")}
      ${skill("Embeddings")}
      ${skill("OpenAI API")}
      ${skill("Gemini API")}
      ${skill("HTML")}
      ${skill("CSS")}
      ${skill("JavaScript")}
      ${skill("Flask")}
      ${skill("FastAPI")}
      ${skill("Git")}
      ${skill("GitHub")}
      ${skill("MySQL")}
  </div>

</section>
  `;

}

/* Skill Pill */
function skill(name: string) {
  return `
    <span
      class="px-5 py-2 rounded-full bg-white/5 border border-white/10
             text-sm text-gray-300
             hover:border-primary hover:text-primary transition"
    >
      ${name}
    </span>
  `;
}
