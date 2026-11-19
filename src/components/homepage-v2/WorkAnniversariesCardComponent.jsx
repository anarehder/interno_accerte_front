import styled from "styled-components";
import CardComponent from "./ui/CardComponent";
import AvatarComponent from "./ui/AvatarComponent";
import { colors } from "./ui/colors";

const ANNIVERSARIES = [
    { name: "Marcos Vinícius", date: "05 de junho", years: 3 },
    { name: "Larissa Mendes", date: "12 de junho", years: 5 },
    { name: "Rafael Costa", date: "20 de junho", years: 7 },
    { name: "Fernanda Souza", date: "28 de junho", years: 2 },
];

function WorkAnniversariesCardComponent() {
    return (
        <CardComponent title="Aniversários de tempo de casa" titleColor={colors.purple}>
            <PersonList>
                {ANNIVERSARIES.map((person) => (
                    <PersonItem key={person.name}>
                        <AvatarComponent name={person.name} size={40} color={colors.purple} />
                        <TextBlock>
                            <h4>{person.name}</h4>
                            <p>{person.date}</p>
                        </TextBlock>
                        <Years>{person.years} anos</Years>
                    </PersonItem>
                ))}
            </PersonList>
        </CardComponent>
    );
}

export default WorkAnniversariesCardComponent;

const PersonList = styled.div`
    flex-direction: column;
    gap: 14px;
`;

const PersonItem = styled.div`
    align-items: center;
    gap: 12px;
`;

const TextBlock = styled.div`
    flex: 1;
    flex-direction: column;
    gap: 2px;
    min-width: 0;

    h4 {
        text-align: left;
        font-size: 14px;
        font-weight: 700;
        color: ${colors.text};
    }

    p {
        text-align: left;
        font-size: 12px;
        color: ${colors.textMuted};
    }
`;

const Years = styled.span`
    width: fit-content;
    white-space: nowrap;
    font-size: 12.5px;
    font-weight: 600;
    color: ${colors.textMuted};
`;
