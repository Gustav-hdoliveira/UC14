import React from "react";
import "./MonsterData.css"
export default function MonsterData({nome, titulo, classe, periculosidade, imagem}){
    return(
        <article className="Monster-Data">
            {/** Cabaçalho do monstro */}
            <div className="Monster-Class">
                {/** Imagem do jogador */}
                <img src={imagem} alt={nome} className="Monster-image" />
                {/** Bloco de informações textuais ao lado da imagem */}
                <div className="Monster-info">
                    {/** Nome do jogador */}
                    <h3 className="Monster-nome">{nome}</h3>
                    <span className="Monster-etiqueta">{titulo}</span>
                </div>
            </div>
            {/** Área de informação resumidas */}
            <div className="Monster-meta">
                <span><strong> Classe:</strong>{classe}</span>
                <span><strong> Periculosidade:</strong>{periculosidade}</span>
            </div>
        </article>
    )
}