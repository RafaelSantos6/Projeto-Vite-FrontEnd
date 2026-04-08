import './ style.css'

export default function CardEvento({ evento }) {
    return (
        <div className="card-evento">
            <img src={evento.capa} alt={evento.titulo} />
            <p className='corpo'>
                {evento.tema.nome}
            </p>
            <p className='data'>
                {evento.data.toLocaleDateString('pt-BR')}
            </p>
            <h4 className='titulo'>
                {evento.titulo}
            </h4>
        </div>
    )
}