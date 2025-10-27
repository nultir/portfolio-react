import { Welcome } from "./welcome";
import { Projects } from "./projects";

export function CardChanging() {


  return (
    
    <div className="relative flex flex-col w-full justify-center items-center text-white">
        <section className="w-screen h-screen flex items-center justify-center snap-start">
        <Welcome />
      </section>

      <section className="w-screen h-screen flex items-center justify-center snap-start">
        <Projects />
      </section>

      <section className="w-screen h-screen flex items-center justify-center text-white text-4xl snap-start">
        <p>Koniec strony 👋</p>
      </section>
    </div>

     

  );
}