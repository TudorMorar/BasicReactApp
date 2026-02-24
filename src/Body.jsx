import ImaginePrimaPagina from "./ImaginePrimaPagina";
import ServiciileMele from "./ServiciileMele";
import DescriereServicii from "./DescriereServicii";
import PreturiCuratare from "./Preturi curatare";
import Contact from "./Contact"
import Programare from "./Programare";
import BeforeAfterComparison from "./BeforeAfterComparison"
import { motion } from "framer-motion";

export default function Body({ section }) {
  const fadeVariants = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } };

  let content;

  switch (section) {
    case "acasă":
      content = (
        <>
          <h1>Curățenie profesională la domiciliu</h1>
          <ImaginePrimaPagina/>
          <PreturiCuratare/>
          <DescriereServicii/>
          <BeforeAfterComparison/>


        </>
      );
      break;

    case "servicii":
      content = (
        <>
          <ServiciileMele/>
        </> 
      );
      break;

    case "contact":
      content = (
        <>
          <Contact/>
        </>
      );
      break;

    case "programare":
      content = (
        <>
          <Programare/>
        </>
      );
      break;

    default:
      content = null;
  }

  return (
    <motion.div
      className="body"
      initial="hidden"
      animate="visible"
      exit="hidden"
      variants={fadeVariants}
      transition={{ duration: 0.3 }}
    >
      {content}
    </motion.div>
  );
}
