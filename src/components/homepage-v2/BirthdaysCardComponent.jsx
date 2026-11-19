import styled from "styled-components";
import { FiGift } from "react-icons/fi";
import CardComponent from "./ui/CardComponent";
import AvatarComponent from "./ui/AvatarComponent";
import { colors } from "./ui/colors";

const BIRTHDAYS = [
    { name: "Juliana Andrade", date: "05 de junho" },
    { name: "Thiago Martins", date: "12 de junho" },
    { name: "Beatriz Lima", date: "20 de junho" },
    { name: "Carlos Eduardo", date: "28 de junho" },
];

function BirthdaysCardComponent() {
    return (
        <CardComponent title="Aniversariantes do mês" titleColor={colors.teal}>
            <PersonList>
                {BIRTHDAYS.map((person) => (
                    <PersonItem key={person.name}>
                        <AvatarComponent name={person.name} size={40} />
                        <TextBlock>
                            <h4>{person.name}</h4>
                            <p>{person.date}</p>
                        </TextBlock>
                        <FiGift size={18} color={colors.teal} />
                    </PersonItem>
                ))}
            </PersonList>
        </CardComponent>
    );
}

export default BirthdaysCardComponent;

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
