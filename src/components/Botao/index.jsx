export default function Botao ({children, ...props}) {
    return (
        <button className="botao" {...props}>
            {children}
        </button>
    )
}