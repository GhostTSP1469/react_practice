

import './App.css'

function App() {
 

  return (
    <>
     <header className="header">

  <div className="container header-inner">

    <div className="logo-block">

      <img src="/logo.png" className="logo" alt="logo"/>

      <div className="logo-text">

        <div className="brand">MPASSISTANT</div>

        <div className="subtitle">
          Аналитика и оцифровка продаж
          <span className="wb">Wildberries</span> и
          <span className="ozon"> Ozon</span>
        </div>

      </div>

    </div>


    <nav className="nav">

      <a href="#">О нас</a>
      <a href="#">Возможности</a>
      <a href="#">Тарифы</a>

    </nav>


    <div className="auth">

      <button className="login">
        ⮕ Вход
      </button>

      <button className="signup">
        Зарегистрироваться
      </button>

    </div>

  </div>

</header>
<section className="hero">

<div className="container hero-grid">

<div className="hero-left">

<h1>
<span className="green">Внутренняя аналитика</span><br/>

и <span className="blue">финансовый учёт</span> для бизнеса<br/>

на маркетплейсах

<img src="/ozon.png" className="market"/>
<img src="/wb.png" className="market"/>

</h1>

<p className="hero-sub">

Увеличивай прибыль, автоматизируй рутину и экономь время  
на сборе и анализе отчётов

</p>


<div className="trial">

<p>

Начните свой 3-дневный пробный период  
с неограниченным доступом ко всем возможностям

</p>

<div className="trial-form">

<input placeholder="Введите ваш email"/>

<button>Попробовать</button>

</div>

</div>

</div>


<div className="hero-right">

<img src="/boxes.png"/>

</div>

</div>



<div className="stats container">

<div className="stat">

<h2>777</h2>

<p>
Увеличивай прибыль, автоматизируй рутину и экономь время
</p>

</div>

<div className="stat">

<h2>5</h2>

<p>
Увеличивай прибыль, автоматизируй рутину и экономь время
</p>

</div>

<div className="stat">

<h2>100 000</h2>

<p>
Увеличивай прибыль, автоматизируй рутину и экономь время
</p>

</div>

</div>

</section>
<section className="features-section">

  <div className="container">

    <h2 className="features-title">Возможности сервиса</h2>

    

    <div className="tabs">

      <button className="tab active">Финансовая аналитика</button>
      <button className="tab">Товарная аналитика</button>
      <button className="tab">Аналитика внутренней рекламы</button>
      <button className="tab">Статистика</button>
      <button className="tab">Инструменты</button>

    </div>


    <div className="features-grid">


      <div className="features-left">

        <h3>Инструменты для финансовой аналитики</h3>

        <ul className="features-list">

          <li>Отчёт о прибылях и убытках (P&L)</li>
          <li>Отчёт о движении денежных средств (ДДС)</li>
          <li>Журнал операций</li>
          <li>Сводка продаж</li>
          <li>Учёт самовыкупов</li>

        </ul>

        <button className="try-btn">
          Попробовать бесплатно
        </button>

      </div>


      {/* right image */}

      <div className="features-right">

        <img src="/table.png" alt="table"/>

      </div>

    </div>

  </div>

</section>
<section className="reports">

<div className="container">



<div className="cta">

<div className="cta-text">

<h2>Начните экономить своё время</h2>

<p>
3-дневный пробный период с неограниченным доступом
ко всем возможностям
</p>

<div className="cta-form">

<input placeholder="Введите ваш email"/>

<button>Попробовать</button>

</div>

</div>

<img src="/girl.png" className="cta-girl"/>

</div>





<div className="reports-grid">

<div className="reports-left">

<h2>
Собираем единые отчёты по всем
вашим магазинам
</h2>

<p className="subtitle">
С Mpassistant вы сможете:
</p>

<div className="report-item">

<img src="/check.png"/>

<p>
Сможете видеть прибыль по всем магазинам
и маркетплейсам в одном месте
</p>

</div>

<div className="report-item">

<img src="/check.png"/>

<p>
Не потратите время на сбор данных
из нескольких кабинетов или маркетплейсов
</p>

</div>

<div className="report-item">

<img src="/check.png"/>

<p>
Добавите любое количество магазинов
</p>

</div>

</div>


<div className="reports-right">

<img src="/shops.png"/>

</div>

</div>

</div>

</section>
<section className="features">

<h2>Почему выбирают Mpassistant</h2>

<div className="features-grid">

<div className="feature-card">

<div className="feature-title">

<img src="/icons/accuracy.svg" />

<h3>Точность данных</h3>

</div>

<p>
Данные в отчётах сервиса полностью совпадают с данными ваших магазинов
на маркетплейсах.
</p>

</div>


<div className="feature-card">

<div className="feature-title">

<img src="/icons/function.svg" />

<h3>Большой функционал</h3>

</div>

<p>
Полный набор инструментов для внутренней аналитики для Wildberries и Ozon.
</p>

</div>


<div className="feature-card">

<div className="feature-title">

<img src="/icons/learning.svg" />

<h3>Лёгкость освоения</h3>

</div>

<p>
Наши отчёты просты и удобны.
</p>

</div>


<div className="feature-card">

<div className="feature-title">

<img src="/icons/users.svg" />

<h3>Подходит всем</h3>

</div>

<p>
Подходит как для новичков, так и для опытных селлеров.
</p>

</div>


<div className="feature-card">

<div className="feature-title">

<img src="/icons/security.svg" />

<h3>Конфиденциальность</h3>

</div>

<p>
Ваши данные надежно защищены.
</p>

</div>


<div className="feature-card">

<div className="feature-title">

<img src="/icons/support.svg" />

<h3>Служба заботы</h3>

</div>

<p>
Наша служба заботы работает 24/7.
</p>

</div>

</div>

</section>
<section className="trial">

<div className="container trial-inner">

<div className="trial-text">

<h2>Попробуйте бесплатно</h2>

<p>
3-дневный пробный период с неограниченным доступом
ко всем возможностям
</p>

<div className="trial-form">

<input placeholder="Введите ваш email" />

<button>
Попробовать
</button>

</div>

</div>


<div className="trial-images">

<img src="/gift1.png" className="gift1"/>
<img src="/gift2.png" className="gift2"/>

</div>

</div>

</section>
    </>
  )
}

export default App
