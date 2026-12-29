'use client'

import { NavigationMenu } from "@/components/NavigationMenu";
import "./style.scss";
import { Header } from "@/components/Header";
import { ABASHOMEPAGE } from "@/components/commonData";

export default function HomePage() {

  return (
    <section className="home-page">
      
      {/* Header */}
      <Header 
        navigationMenu={<NavigationMenu abas={ABASHOMEPAGE}/>}
      />

      {/* Navegação da Página */}
      <NavigationMenu abas={ABASHOMEPAGE} title indexOnItems/>

    </section>
  );
}


{/* <section className="home-page">
    {/* Header */}
    // <Header />

    // <main className="home-page-main">

      {/* Hero */}
      // <section className="hero">
      //   <h1>Laboratório de Ideias</h1>
      //   <p>Aprendendo e criando inovações.</p>
      // </section>

      {/* Navegação */}
      // <section className="home-page-navigation">
      //   <header className="home-page-navigation-header">
      //     <h2>
      //       Navegação
      //     </h2>
      //   </header>
      //   <div className="home-page-navigation-actions">
      //     <Link href={`#objetivos`}>
      //       <article className="toObjetivos">
      //         <h3>
      //           <span className="material-symbols-outlined">flag</span>
      //           Objetivos
      //         </h3>
      //       </article>
      //     </Link>
      //     <Link href={`#projetos`}>
      //       <article className="toProjetos">
      //         <h3>
      //           <span className="material-symbols-outlined">folder</span>
      //           Projetos
      //         </h3>
      //       </article>
      //     </Link>
      //     <Link href={`#equipe`}>
      //       <article className="toEquipe">
      //         <h3>
      //           <span className="material-symbols-outlined">people</span>
      //           Equipe
      //         </h3>
      //       </article>
      //     </Link>
      //     <Link href={`#participacoes`}>
      //       <article className="toParticipacoes">
      //         <h3>
      //           <span className="material-symbols-outlined">co_present</span>
      //           Participações
      //         </h3>
      //       </article>
      //     </Link>
      //   </div>
      // </section>

      
      {/* Início */}
      // <section className="inicio">
      //   <div className="inicio-image">
      //     <Image src="/lab_ideias_welcome.png" alt="Welcome to Laboratório de Ideias" height={600} width={600}/>
      //   </div>
      //   <main className="inicio-content">
      //     <header className="inicio-content-header">
      //       <h2>
      //         <span className="material-symbols-outlined">home</span>
      //         Início
      //       </h2>
      //     </header>
      //     <div className="inicio-content-text">
      //       <p>
      //         O Laboratório de Ideias é um Projeto de Ensino que visa fomentar a criatividade e curiosidade de seus participantes, além de desenvolver soluções para problemas e demandas. 
      //         Seu foco não é apenas resolver demandas, mas também promover o aprendizado dos participantes. 
      //         Abaixo, você encontrará mais informações sobre o projeto, seus objetivos, participações, soluções desenvolvidas, integrantes e até um espaço para cadastrar sua ideia. 
      //         Além disso, o Laboratório de Ideias faz parte do grupo <a href="https://dgp.cnpq.br/dgp/espelhogrupo/796428" target="_blank">Desenvolvimento Interdisciplinar de Sistemas e Inovações</a>. 
      //       </p>
      //     </div>
      //   </main>
      // </section>

      {/* Objetivos */}
      // <section className="objetivos" id="objetivos">
      //   <main className="objetivos-content">
      //     <header className="objetivos-content-header">
      //       <h2>
      //         <span className="material-symbols-outlined">flag</span>
      //         Objetivos
      //       </h2>
      //     </header>
      //     <div className="objetivos-content-text">
      //       <p>
      //         O objetivo principal do projeto é fomentar e elaborar propostas de inovação tecnológica que atendam às demandas da sociedade local, 
      //         incentivando os alunos do Curso Técnico em Informática a explorar sua criatividade e espírito empreendedor. 
      //         Além disso, busca melhorar habilidades sociais, de apresentação e despertar o interesse por aprender mais sobre a área.
      //       </p>
      //     </div>
      //   </main>
      //   <div className="objetivos-image">
      //     <Image src={`/lab_ideias_objetivos.png`} alt="Ilustração - Objetivos" height={600} width={600} />
      //   </div>
      // </section>
    // </main>
  // </section> 