import MonsterData from "./components/MonsterData";
import React from "react";
import Titulo from "./components/Titulo";


export default function App(){

  const Monsters = [
    {
      id: 1,
      nome: "Nergigante",
      titulo: "Dragão imortal",
      classe: "Dragão Ancião",
      periculosidade: "7 Estrelas",
      imagem: "https://static.wikia.nocookie.net/monsterhunter/images/8/89/MHW-Nergigante_Render_001.png/revision/latest?cb=20190914060417"
    },
    {
      id: 2,
      nome: "Nargacuga",
      titulo: "Sombra mortal",
      classe: "Wyvern voador",
      periculosidade: "4 Estrelas",
      imagem: "https://th.bing.com/th/id/R.291fe84202484d8f89e0dbfaeee0f035?rik=mewrCjpcs3rKaw&riu=http%3a%2f%2fimg3.wikia.nocookie.net%2f__cb20140303144820%2fmonsterhunter%2fimages%2fb%2fb6%2fMHHC-Nargacuga_Background_001.jpg&ehk=M1%2fQnEYKFsuScH6S7LE98jXMq2i1GL34BMGyE8MsGs0%3d&risl=&pid=ImgRaw&r=0"
    }
  ]
  return(
    <main
    style={{
      display: "flex",
      gap: "20px",
      justifyContent: "center",
      marginTop: "50px",
      flexWrap: "wrap"
    }}
    >
      {}
       <div style={{width: "100%"}}>
        <Titulo texto = "Descrições de monstros"/>
       </div>
       {}
       {}
       {}
       {
        jogadores.map((j) => (
          <CardJogadores key={j.id}{...j}/>
        ))
       }
    </main> 
  )


}