import styles from './Card.module.css';
import { FaHtml5, FaCss3Alt, FaJs, FaReact  } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa6";
import { Link } from 'react-router-dom';

export default function Card({titulo, url}) {
    return (
        <section className={styles.card}>
            <h3>{titulo}</h3>
            
            
            <div className={styles.card_footer}>
                {/* <div className={styles.card_icones}>
                    "<FaHtml5 />
                    <FaCss3Alt />
                    <FaJs />
                    <FaReact />"
                   
                </div> */}
                <Link to={url} className={styles.card_botao}>
                    <FaArrowRight/>
                </Link>
            </div>
        </section>
    )
}