import { motion, useReducedMotion } from "motion/react";

/**
 * The homelab drawn as a rack. Each unit is a physical machine; the lines on
 * its faceplate are what runs on it. Underneath it is an ordered list, so it
 * reads the same to a screen reader.
 *
 * The one orchestrated moment on the site: on first paint the status lights
 * come on top to bottom, like a rack powering up. With reduced motion they are
 * simply on.
 */
export default function Rack({ units }) {
  const reduce = useReducedMotion();

  return (
    <div className="rack">
      <div className="rack-rail" aria-hidden="true" />
      <ol className="rack-units">
        {units.map((unit, index) => (
          <li className="rack-unit" style={{ "--u": unit.height }} key={`${unit.name}-${index}`}>
            <span className="rack-ear" aria-hidden="true" />
            <div className="rack-face">
              <motion.span
                className="rack-led"
                aria-hidden="true"
                initial={reduce ? false : { opacity: 0.15 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25 + index * 0.18, duration: 0.12 }}
              />
              <div className="rack-id">
                <h4>{unit.name}</h4>
                <p className="meta">{unit.kind}</p>
              </div>
              <ul className="rack-runs">
                {unit.runs.map((run) => (
                  <li key={run.what}>
                    {run.host ? <code>{run.host}</code> : null}
                    <span>{run.what}</span>
                  </li>
                ))}
              </ul>
              <span className="rack-vent" aria-hidden="true" />
            </div>
            <span className="rack-ear" aria-hidden="true" />
          </li>
        ))}
      </ol>
      <div className="rack-rail" aria-hidden="true" />
    </div>
  );
}
