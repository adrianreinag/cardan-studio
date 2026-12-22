"use client";

import { useState } from "react";
import styles from "./Solicitud.module.css";

/** La cita que Lola se encuentra por la mañana. El botón funciona. */
export function Solicitud() {
  const [confirmada, setConfirmada] = useState(false);

  return (
    <div className={styles.solicitud}>
      <p className={styles.estado}>
        {confirmada ? "Cita confirmada" : "Cita pendiente"}
      </p>
      <p className={styles.cita}>Marta, corte y color</p>
      <p className={styles.cuando}>Sábado a las 12:30</p>

      <div aria-live="polite">
        {confirmada && (
          <div className={styles.enviado}>
            <p>Marta recibe este mensaje:</p>
            <p className={styles.mensaje}>
              ¡Confirmado, Marta! Te esperamos el sábado a las 12:30 para corte y
              color.
            </p>
          </div>
        )}
      </div>

      <button
        type="button"
        className={confirmada ? "boton boton--secundario" : "boton"}
        onClick={() => setConfirmada(!confirmada)}
      >
        {confirmada ? "Volver a empezar" : "Confirmar cita"}
      </button>
    </div>
  );
}
