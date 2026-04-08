import TituloDeFormulario from './../TituloFormulario'
import CampoDeFormulario from './../CampoDeFormulario'
import CampoDeEntrada from './../CampoDeEntrada';
import Label from './../Label';
import ListaSuspensa from './../ListaSuspensa';
import Botao from './../Botao';

export default function FormularioDeEvento({ temas }) {

    

    return (
        <form className='form-evento'>


            <TituloDeFormulario>
                Preencha para Criar um Evento
            </TituloDeFormulario>
            <CampoDeFormulario>
                <Label htmlFor="nome">Qual é o  nome do evento?</Label>
                <CampoDeEntrada type="text" id='nome' />
            </CampoDeFormulario>

            <TituloDeFormulario>Qual o endereço da imagens?</TituloDeFormulario>
            <CampoDeFormulario>
                <Label htmlFor="endereco">Selecione o endereço </Label>
                <CampoDeEntrada type="file" id="arquivo" />
            </CampoDeFormulario>

            <TituloDeFormulario>Data Do Evento</TituloDeFormulario>
            <CampoDeFormulario>
                <Label htmlFor="data" >Selecione a data</Label>
                <CampoDeEntrada type="date" id="data" ></CampoDeEntrada>
            </CampoDeFormulario>

            <TituloDeFormulario>Qual o tipo do evento?</TituloDeFormulario>
            <CampoDeFormulario>
                <Label htmlFor="tipo">Selecione o tipo do evento</Label>
                <ListaSuspensa id="tipo" items={temas} />
            </CampoDeFormulario>
            <Botao>Criar Evento</Botao>

        </form>
    )
}