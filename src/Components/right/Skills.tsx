import { BasicLanguageSkills } from "../../consts/const.BasicLanguages"
import { FrameworkSkills } from "../../consts/const.Frameworks"
import { MiddleLanguageSkills } from "../../consts/const.MiddleLanguages"

const Skills = () => {

  return (
    <>
      <h1 className="text-2xl font-serif text-gray-900 text-center p-3">Habilidades</h1>
      <hr className="border border-gray-800" />
      <div className="p-3"></div>
      <p className="text-gray-900">
        Cuento con manejo básico en lenguajes como:</p>{BasicLanguageSkills.map((language) =>(
        <ul key={language.Number}>
            <li>- {language.Name}</li>
        </ul>
      ))}
        <p>así como un nivel intermedio en:</p>{MiddleLanguageSkills.map((language) =>(
            <ul key={language.Number}>
                <li>- {language.Name}</li>
            </ul>
        ))}
        <p>y uso de frameworks como:</p>{FrameworkSkills.map((framework) =>(
            <ul key={framework.Name}>
                <li>- {framework.Name}</li>
            </ul>
         ))}
        <p>lo que me permite participar en el desarrollo de aplicaciones web
        y en la estructuración de servicios backend. Tengo experiencia en comprensión
        de procesos y uso de herramientas para la gestión y análisis del software.
        Poseo un pensamiento lógico que me facilita analizar situaciones, identificar fallos,
        diagnosticar problemas técnicos y proponer soluciones eficientes.
        Me adapto con rapidez a nuevas tecnologías, lenguajes y entornos de trabajo,
        manteniendo siempre una actitud de aprendizaje continuo y actualización constante.
        Además, destaco por mi organización, responsabilidad y compromiso en la entrega de tareas,
        así como por una comunicación clara y efectiva que favorece el trabajo colaborativo</p>
    </>
  )
}

export default Skills
