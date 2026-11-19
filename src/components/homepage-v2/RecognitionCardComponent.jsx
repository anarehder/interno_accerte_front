import styled from "styled-components";
import { useState } from "react";
import { FiStar } from "react-icons/fi";
import CardComponent from "./ui/CardComponent";
import AvatarComponent from "./ui/AvatarComponent";
import { colors } from "./ui/colors";

const RECOGNITIONS = [
    {
        name: "Rafael",
        message: "Obrigado por ir além todos os dias e fazer a diferença com excelência.",
        author: "Juliana S.",
    },
    {
        name: "Marina",
        message: "Sempre disposta a ajudar o time e entregar com qualidade.",
        author: "Equipe TI",
    },
    {
        name: "Diego",
        message: "Excelente condução do projeto do último trimestre.",
        author: "Carlos E.",
    },
];

function RecognitionCardComponent() {
    const [active, setActive] = useState(0);
    const current = RECOGNITIONS[active];

    return (
        <CardComponent icon={<FiStar size={18} color={colors.teal} />} title="Reconhecimentos" titleColor={colors.teal}>
            <RecognitionRow>
                <AvatarComponent name={current.name} size={56} color={colors.teal} />
                <TextBlock>
                    <h4>Parabéns, {current.name}! 👋</h4>
                    <p>{current.message}</p>
                    <span>Reconhecido por: {current.author}</span>
                </TextBlock>
            </RecognitionRow>

            <Dots>
                {RECOGNITIONS.map((_, index) => (
                    <Dot key={index} $active={index === active} onClick={() => setActive(index)} />
                ))}
            </Dots>
        </CardComponent>
    );
}

export default RecognitionCardComponent;

const RecognitionRow = styled.div`
    gap: 14px;
    align-items: flex-start;
`;

const TextBlock = styled.div`
    flex-direction: column;
    gap: 6px;

    h4 {
        text-align: left;
        font-size: 15px;
        font-weight: 700;
        color: ${colors.text};
    }

    p {
        text-align: left;
        font-size: 13px;
        color: ${colors.textMuted};
        line-height: 18px;
    }

    span {
        font-size: 12px;
        color: ${colors.textLight};
        font-weight: 500;
    }
`;

const Dots = styled.div`
    margin-top: 16px;
    width: fit-content;
    gap: 6px;
`;

const Dot = styled.span`
    display: flex;
    width: ${(props) => (props.$active ? "16px" : "6px")};
    height: 6px;
    border-radius: 3px;
    background-color: ${(props) => (props.$active ? colors.teal : colors.border)};
    cursor: pointer;
`;
