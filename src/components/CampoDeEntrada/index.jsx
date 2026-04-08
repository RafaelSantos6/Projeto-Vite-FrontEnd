export default function CampoDeFormulario ({children, ...props}) {
    return (
        <input className="campo-de-formulario" {...props}>
            {children}
        </input>
    )
}