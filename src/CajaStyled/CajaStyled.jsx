import styled from "styled-components";

const ContenedorEspecial = styled.div`
background-color: #f0f7ff;
border: 2px dashed #005cc5;
padding: 20px;
border-radius: 8px;
max-width: 448px;
`;

const BotonDinamico = styled.button`
bacgroud-color: #005cc5;
color: white;
padding: 8px 16px;
border: none;
border-radius: 4px;
cursor: pointer;

&:hover {
background-color: #004494;
}
`;

export function CajaStyled() {
    return (
        <ContenedorEspecial>
            <BotonDinamico>Accion</BotonDinamico>
        </ContenedorEspecial>
    );
}