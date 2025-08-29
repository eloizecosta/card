import styles from "./SobreMim.module.css";
import minhaFoto from "../../assets/minha_foto.jpg";
import { CiInstagram } from "react-icons/ci";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io5";


const SobreMim = () => {
  return (
    <section id="sobre" className={styles.sobre}>
    

      <div className={styles.conteudo}>
          <div className={styles.texto}>
              <h2>Eloize Costa</h2>
              <p>
              Este é o meu portifólio pessoal. Aqui compartilho
              algumas informações sobre mim e alguns projetos desenvolvidos
              no curso de Desenvolvimento de Sistemas do Senai.
              </p>

              <div className={styles.redes}>
                  <p className="fontez">@costaeloize</p>
                  <div className={styles.icones}>
                      <CiInstagram />
                      <FaFacebookF />
                      <FaTwitter />
                      <IoLogoWhatsapp />
                  </div>
              </div>

          </div>

           <div className={styles.imagens}>
            <img
              className={styles.minhaFoto}
              src={minhaFoto}
              alt="Foto de Perfil"
              loading="lazy"
            />
          </div>
         
         <div>
       
         </div>
        

      </div>

    </section>

  );
};

export default SobreMim 