export default function CampoDeFormulario ({children, ...props}) {
    return (
        <fieldset className="campo-de-formulario" {...props}>
            {children}
        </fieldset>
    )
}