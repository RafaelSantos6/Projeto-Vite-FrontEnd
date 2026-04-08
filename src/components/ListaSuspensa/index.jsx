import './index.css'

export default function ListaSuspensa({ items, ...resto }) {
    return (
        <select {...resto} className="lista-suspensa" defaultValue="">
            <option value="" disabled>Selecione uma opção</option>
            {items.map(function(item){
                return <option key={item.id} value={item.id}>
                    {item.nome}
                </option>
            })}
        </select>
    )
}