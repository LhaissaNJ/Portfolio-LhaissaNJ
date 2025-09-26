import { useState, useRef } from "react"
import "./App.css"
import Curseur from "./Curseur"
import Projets from "./Projets"
import Footer from "./Footer"
import Hero from "./Hero"
import {
  motion,
  useTransform,
  useMotionValue,
  useAnimationFrame
} from "framer-motion";
import { wrap } from "@motionone/utils";

function DefilementLogiciels({ children, baseVelocity = 100 }) {
  const baseX = useMotionValue(0);
  const x = useTransform(baseX, (v) => `${wrap(-20, -45, v)}%`);
  const directionFactor = useRef(1);

  useAnimationFrame((t, delta) => {

    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="DefilementLogiciels">
      <motion.div className="scroller" style={{ x }}>
        <span>{children} </span>
        <span>{children} </span>
        <span>{children} </span>
        <span>{children} </span>
      </motion.div>
    </div>
  );
}

function App() {
  return (<>
      <Curseur />
      <Hero />
      <div className="NomsLogiciels">
          <DefilementLogiciels baseVelocity={-2.5}>Photoshop &nbsp; Illustrator &nbsp; Figma &nbsp; Premiere Pro &nbsp; After Effects</DefilementLogiciels>
      </div>
      <Projets />
        <div className="NomsLogiciels">
          <DefilementLogiciels baseVelocity={2.5}>React &nbsp; CSS &nbsp; HTML &nbsp; JavaScript &nbsp; C#  </DefilementLogiciels>
        </div>
      <Footer />
    </>
  )
}


export default App
