import "./App.css";
import MyPng from "./assets/PngForInfo.jpg";
import MMAa from "./assets/mmaone.jpg";
import MMAb from "./assets/mmatwo.jpg";
import MMAc from "./assets/mmathree.jpg";

function App() {
  return (
    <div className="conr1">
      <div className="NavBar">
        <h1 className="kol1">Info About Me</h1>

        <div className="for-navbar">
          <h3 className="kol2">+998 (90) 013 90 17</h3>

          <hr className="kol3"></hr>

          <a href=" https://www.instagram.com/k_s_a_038/" className="info">
            <i class="ri-instagram-fill kol4"></i>
          </a>
          <a href="https://t.me/Ksa_038" className="info">
            <i class="ri-telegram-2-fill kol5"></i>
          </a>
        </div>
      </div>

      <div className="conr-for-flex">
        <div className="mconr1">
          <h1 className="lol1">Меня зовут Султан.</h1>
          <p className="lol2">
            Меня зовут Султан, мне 17 лет, я живу в Узбекистане. Интересуюсь
            программированием и развиваюсь в сфере веб-разработки. Уже изучаю
            HTML, CSS и JavaScript, стремлюсь создавать современные и удобные
            сайты. Также занимаюсь спортом и работаю над своей физической
            формой. В будущем хочу стать успешным разработчиком и зарабатывать
            на своих навыках.
          </p>
        </div>

        <div className="mconr2">
          <img className="lol3" src={MyPng} alt="photo"></img>
        </div>
      </div>

      <h1 className="pol4">My Hobby-Sport</h1>

      <div className="mconr3">
        <img src={MMAa} className="pol5"></img>
        <img src={MMAb} className="pol6"></img>
        <img src={MMAc} className="pol7"></img>
      </div>

      <div className="mconr4">
        <p className="pol8">
          Смешанные единоборства (MMA) — это современный вид спорта, который
          объединяет разные боевые стили, такие как бокс, борьба, джиу-джитсу и
          кикбоксинг. Этот спорт требует силы, выносливости, техники и сильного
          характера. Бойцы должны уметь драться как в стойке, так и в партере. Я
          тоже занимался MMA на профессиональном уровне, что помогло мне развить
          дисциплину, уверенность и умение контролировать себя в сложных
          ситуациях. Тренировки закаляют не только тело, но и дух. Сегодня MMA
          считается одним из самых сложных и зрелищных видов спорта, который
          продолжает набирать популярность во всем мире.
        </p>
      </div>
    </div>
  );
}

export default App;
