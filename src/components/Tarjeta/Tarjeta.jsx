import styles from "./Tarjeta.module.css"

export function Tarjeta() {
    return (
        <div className={styles.caja}>
            <h3 className={styles.titulo}>Titulo Seguro (Modules)</h3>
            <p>Estilos aislados hermeticamente del resto del proyecto.</p>
        </div>
    );
}